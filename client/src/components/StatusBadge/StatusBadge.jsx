import React from 'react';
import './StatusBadge.css';

import { 
  MdCheckCircle, 
  MdError, 
  MdHelp, 
  MdAccessTime 
} from 'react-icons/md';

const StatusBadge = ({ status, type = 'item' }) => {
  let badgeClass = 'badge ';
  let icon = null;
  let text = status;

  if (type === 'item') {
    switch (status.toLowerCase()) {
      case 'lost':
        badgeClass += 'badge-danger';
        icon = <MdError />;
        text = 'Lost';
        break;
      case 'found':
        badgeClass += 'badge-success';
        icon = <MdCheckCircle />;
        text = 'Found';
        break;
      default:
        badgeClass += 'badge-secondary';
        icon = <MdHelp />;
    }
  } else if (type === 'claim') {
    switch (status.toLowerCase()) {
      case 'pending':
      case 'unclaimed':
        badgeClass += 'badge-warning';
        icon = <MdAccessTime />;
        break;
      case 'approved':
      case 'claimed':
        badgeClass += 'badge-success';
        icon = <MdCheckCircle />;
        break;
      case 'rejected':
        badgeClass += 'badge-danger';
        icon = <MdError />;
        break;
      default:
        badgeClass += 'badge-secondary';
        icon = <MdHelp />;
    }
  }

  return (
    <span className={badgeClass}>
      {icon}
      <span className="badge-text">{text}</span>
    </span>
  );
};

export default StatusBadge;
