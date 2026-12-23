import profile from '../config/profile';
import { L } from '../_shared/l10n';

export function UserCard({ dark }: { dark: boolean }) {
  return (
    <div className="flex flex-col items-center px-4 pt-6 pb-4">
      <img
        src={profile.avatar}
        alt={profile.name}
        className={`h-[86px] w-[86px] rounded-full border-2 object-cover shadow-sm ${
          dark ? 'border-gray-700' : 'border-white'
        }`}
      />
      <div className={`mt-3 text-[17px] font-bold ${dark ? 'text-gray-100' : 'text-gray-900'}`}>
        {profile.name}
      </div>
      <div className={`text-[12.5px] ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{profile.role}</div>
      <div className={`mt-2 flex items-center gap-1.5 text-[12px] ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
        <span className="h-2 w-2 rounded-full bg-green-500" />
        {L('Available for hire', 'Disponible')}
      </div>
    </div>
  );
}

export default UserCard;
