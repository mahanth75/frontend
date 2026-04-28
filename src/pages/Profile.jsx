function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>
      <h2>My Profile</h2>

      <div className="profile-card">
        <div className="avatar">{user?.fullName?.charAt(0)}</div>

        <h2>{user?.fullName}</h2>
        <p><b>Email:</b> {user?.email}</p>
        <p><b>Role:</b> {user?.role}</p>
        <p><b>Country:</b> {user?.country}</p>
        <p><b>Phone:</b> {user?.phone}</p>
      </div>
    </div>
  );
}

export default Profile;