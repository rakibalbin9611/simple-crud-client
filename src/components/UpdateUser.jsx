import { useLoaderData } from "react-router";

const UpdateUser = () => {
  const user = useLoaderData();
  console.log(user);

  const handleUserUpdate = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const updatedUser = { name, email };
    console.log(updatedUser);

    fetch(`http://localhost:3000/users/${user._id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updatedUser),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount) {
          console.log("Update done", data);
        }
      });
  };
  return (
    <div>
      <form onSubmit={handleUserUpdate}>
        <input type="text" name="name" defaultValue={user.name} /> <br />
        <input type="text" name="email" defaultValue={user.email} /> <br />
        <input type="submit" value="Update" />
      </form>
    </div>
  );
};

export default UpdateUser;
