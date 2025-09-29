import axios from "axios";
import React, { useEffect, useState } from "react";

const Info = () => {
  const userId = localStorage.getItem("userId");

  console.log(userId);

  const [info, setinfo] = useState({});

  console.log(info);

  const getUser = async () => {
    try {
      const res = await axios.get(
        `https://product-api-mrbb.onrender.com/user/${userId}`
      );
      console.log(res.data);
      setinfo(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getUser();
  }, []);

  return (
    <div className="w-full h-[35rem] bg-white shadow-2xl p-4 flex flex-col justify-around items-center">
      <>
        <div className="w-[60px] h-[60px] bg-white shadow-md rounded-full">
          <img
            src={info?.profilePicture?.url}
            alt=""
            className="w-full h-full rounded-full"
          />
        </div>
        <div>
          <p>Name : {info.fullName}</p>
        </div>
        <div>
          <p>Age : {info.age}</p>
        </div>
        <div>
          <p>PhoneNumber : {info.phoneNumber}</p>
        </div>
        <div>
          <p>Email : {info.email}</p>
        </div>
        <div></div>
      </>
    </div>
  );
};

export default Info;
