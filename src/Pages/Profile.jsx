import React from "react";

const Profile = ({ user }) => {
  if (!user) return <p>No user data</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Profile</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
};

export default Profile;
