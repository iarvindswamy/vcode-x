import React from 'react';
import Modal from './Modal'; // Adjust path to your Modal.jsx

const ReceivedRequestsModal = ({ isOpen, onClose, invites, onAccept, onDecline }) => {
    
    // Sort by date, newest first
    const sortedInvites = [...invites].sort((a, b) => 
        (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)
    );

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Received Requests">
            <div className="max-h-96 overflow-y-auto">
                {sortedInvites.length === 0 ? (
                    <p className="text-gray-400">You have no pending requests.</p>
                ) : (
                    <ul className="space-y-3">
                        {sortedInvites.map(invite => (
                            <li key={invite.id} className="p-3 bg-gray-700 rounded-lg">
                                <div>
                                    <p className="font-semibold text-white">From: {invite.fromUser.name}</p>
                                    <p className="text-sm text-gray-300">Project: {invite.project.name}</p>
                                    <p className="text-xs text-gray-400 mb-3">({invite.fromUser.vcodexId})</p>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => onAccept(invite)}
                                        className="flex-1 bg-green-600 hover:bg-green-500 text-white font-bold py-1 px-3 rounded-md text-sm"
                                    >
                                        Accept
                                    </button>
                                    <button
                                        onClick={() => onDecline(invite.id)}
                                        className="flex-1 bg-red-600 hover:bg-red-500 text-white font-bold py-1 px-3 rounded-md text-sm"
                                    >
                                        Decline
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </Modal>
    );
};

export default ReceivedRequestsModal;