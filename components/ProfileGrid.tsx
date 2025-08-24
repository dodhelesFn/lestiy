
import React from 'react';
import ProfileCard from './ProfileCard';
import { PEOPLE_DATA } from '../constants';

const ProfileGrid: React.FC = () => {
  return (
    <section id="profiles" className="py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {PEOPLE_DATA.map((person, index) => (
          <ProfileCard key={person.name} person={person} index={index} />
        ))}
      </div>
    </section>
  );
};

export default ProfileGrid;
