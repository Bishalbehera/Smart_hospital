import React, { useEffect, useRef, useState } from 'react';
import io from 'socket.io-client';
import Peer from 'simple-peer';
import { Phone, PhoneOff, Video, VideoOff, Mic, MicOff } from 'lucide-react';

const TelemedicineCall = ({ roomId, userId, onEndCall }) => {
  const [peers, setPeers] = useState([]);
  const [stream, setStream] = useState(null);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  
  const socketRef = useRef();
  const userVideo = useRef();
  const peersRef = useRef([]);

  useEffect(() => {
    socketRef.current = io(import.meta.env.VITE_API_BASE_URL || '/'); // Using env variable for API base URL

    navigator.mediaDevices.getUserMedia({ video: true, audio: true }).then(stream => {
      setStream(stream);
      if (userVideo.current) {
        userVideo.current.srcObject = stream;
      }

      socketRef.current.emit('join-room', roomId, userId);

      socketRef.current.on('user-connected', userId => {
        const peer = createPeer(userId, socketRef.current.id, stream);
        peersRef.current.push({
          peerID: userId,
          peer,
        });
        setPeers(users => [...users, { peerID: userId, peer }]);
      });

      socketRef.current.on('offer', payload => {
        const peer = addPeer(payload.signal, payload.callerID, stream);
        peersRef.current.push({
          peerID: payload.callerID,
          peer,
        });
        setPeers(users => [...users, { peerID: payload.callerID, peer }]);
      });

      socketRef.current.on('answer', payload => {
        const item = peersRef.current.find(p => p.peerID === payload.id);
        item.peer.signal(payload.signal);
      });

      socketRef.current.on('ice-candidate', incoming => {
          // Handled internally by simple-peer usually, but if custom:
          // const item = peersRef.current.find(p => p.peerID === incoming.target);
          // if(item) item.peer.signal(incoming.candidate);
      });
    });

    return () => {
      if(stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      socketRef.current.disconnect();
    };
  }, []);

  function createPeer(userToSignal, callerID, stream) {
    const peer = new Peer({
      initiator: true,
      trickle: false,
      stream,
    });

    peer.on('signal', signal => {
      socketRef.current.emit('offer', { userToSignal, callerID, signal });
    });

    return peer;
  }

  function addPeer(incomingSignal, callerID, stream) {
    const peer = new Peer({
      initiator: false,
      trickle: false,
      stream,
    });

    peer.on('signal', signal => {
      socketRef.current.emit('answer', { signal, callerID });
    });

    peer.signal(incomingSignal);

    return peer;
  }

  const toggleVideo = () => {
    if(stream) {
      stream.getVideoTracks()[0].enabled = !isVideoOn;
      setIsVideoOn(!isVideoOn);
    }
  };

  const toggleMic = () => {
    if(stream) {
      stream.getAudioTracks()[0].enabled = !isMicOn;
      setIsMicOn(!isMicOn);
    }
  };

  return (
    <div className="telemedicine-container card" style={{ position: 'relative', overflow: 'hidden', background: '#111', color: '#fff', borderRadius: 'var(--radius-lg)' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', minHeight: '400px', alignItems: 'center' }}>
        
        {/* Local Video */}
        <div style={{ position: 'relative', width: '45%', minWidth: '300px', aspectRatio: '4/3', background: '#000', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
          <video muted ref={userVideo} autoPlay playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(0,0,0,0.5)', padding: '4px 8px', borderRadius: '4px' }}>You</div>
        </div>

        {/* Remote Videos */}
        {peers.map((peer, index) => {
          return (
            <VideoPlayer key={index} peer={peer.peer} peerID={peer.peerID} />
          );
        })}
      </div>

      {/* Controls */}
      <div style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '15px', background: 'rgba(0,0,0,0.6)', padding: '10px 20px', borderRadius: 'var(--radius-full)' }}>
        <button className={`btn ${isMicOn ? 'btn-secondary' : 'btn-danger'}`} onClick={toggleMic} style={{ borderRadius: '50%', width: '50px', height: '50px', padding: '0', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {isMicOn ? <Mic /> : <MicOff />}
        </button>
        <button className={`btn ${isVideoOn ? 'btn-primary' : 'btn-danger'}`} onClick={toggleVideo} style={{ borderRadius: '50%', width: '50px', height: '50px', padding: '0', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {isVideoOn ? <Video /> : <VideoOff />}
        </button>
        <button className="btn btn-danger" onClick={onEndCall} style={{ borderRadius: '50%', width: '50px', height: '50px', padding: '0', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#ef4444' }}>
          <PhoneOff />
        </button>
      </div>
    </div>
  );
};

const VideoPlayer = ({ peer, peerID }) => {
  const ref = useRef();

  useEffect(() => {
    peer.on('stream', stream => {
      ref.current.srcObject = stream;
    });
  }, [peer]);

  return (
    <div style={{ position: 'relative', width: '45%', minWidth: '300px', aspectRatio: '4/3', background: '#000', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
      <video playsInline autoPlay ref={ref} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(0,0,0,0.5)', padding: '4px 8px', borderRadius: '4px' }}>Remote User</div>
    </div>
  );
};

export default TelemedicineCall;
