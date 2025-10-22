import { useLoaderData } from "react-router";

const UserDetail = () => {
  const user = useLoaderData();
  console.log(user);
  return <div>UserDetail</div>;
};

export default UserDetail;
