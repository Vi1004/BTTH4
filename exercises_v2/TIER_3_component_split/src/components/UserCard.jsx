function UserCard({ name, email, avatar }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        margin: "10px",
        padding: "15px"
      }}
    >
      <img
        src={avatar}
        alt={name}
      />

      <h3>{name}</h3>

      <p>{email}</p>
    </div>
  );
}

export default UserCard;