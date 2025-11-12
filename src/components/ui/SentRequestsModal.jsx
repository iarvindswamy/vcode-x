import React from 'react';
import Modal from './Modal'; // Adjust path to your Modal.jsx

const SentRequestsModal = ({ isOpen, onClose, invites }) => {
    
    // Sort invites to show pending first
    const sortedInvites = [...invites].sort((a, b) => {
        if (a.status === 'pending' && b.status !== 'pending') return -1;
        if (a.status !== 'pending' && b.status === 'pending') return 1;
        return (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0);
    });

    const getStatusChip = (status) => {
        switch (status) {
            case 'pending':
                return <span className="text-xs font-medium bg-yellow-600 text-yellow-100 px-2 py-0.5 rounded-full">Pending</span>;
            case 'accepted':
                return <span className="text-xs font-medium bg-green-600 text-green-100 px-2 py-0.5 rounded-full">Accepted</span>;
            case 'declined':
                return <span className="text-xs font-medium bg-red-600 text-red-100 px-2 py-0.5 rounded-full">Declined</span>;
            default:
                return null;
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Sent Requests">
            <div className="max-h-96 overflow-y-auto">
                {sortedInvites.length === 0 ? (
                    <p className="text-gray-400">You haven't sent any requests.</p>
                ) : (
                    <ul className="space-y-3">
                        {sortedInvites.map(invite => (
                            <li key={invite.id} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                                <div>
                                    <p className="font-semibold text-white">To: {invite.toUser.name}</p>
                                    <p className="text-sm text-gray-300">Project: {invite.project.name}</p>
                                    <p className="text-xs text-gray-400">({invite.toUser.vcodexId})</p>
                                </div>
                                {getStatusChip(invite.status)}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </Modal>
    );
};

export default SentRequestsModal;