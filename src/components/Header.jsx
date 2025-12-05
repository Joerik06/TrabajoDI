import { MdSchool, MdPerson } from 'react-icons/md';

export const Header = () => {
  return (
    <header className="flex justify-between items-center p-4 bg-gray-50 text-black shadow">
      <div className="flex items-center">
        <MdSchool className="text-3xl  mr-3" />
        <h1 className="text-lg font-bold">Attendance Dashboard</h1>
      </div>
      <MdPerson className="text-3xl text-black" />
    </header>
  );
};