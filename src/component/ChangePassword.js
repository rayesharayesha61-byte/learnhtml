function ChangePassword() {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Change Password</h2>

      <input type="password" placeholder="Old Password" /><br /><br />
      <input type="password" placeholder="New Password" /><br /><br />
      <input type="password" placeholder="Confirm Password" /><br /><br />

      <button>Update Password</button>
    </div>
  );
}

export default ChangePassword;