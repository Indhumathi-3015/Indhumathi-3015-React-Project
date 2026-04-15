import React, { useEffect, useState } from "react";

const CreateTasks = () => {
  const [message, setMessage] = useState("");

  useEffect(() => {
    // saveTasks();
    setTimeout(() => {
      // verify_token();
      getTasks();
    }, 3000);
    // setTimeout(() => {
    //   editTasks();
    // }, 4000);
    login();
  }, []);

  const getTasks = () => {
    fetch("http://127.0.0.1:8000/getAllTasks")
      .then((res) => res.json())
      .then((data) => setMessage(data?.message))
      .catch((error) => console.error(error));
  };

  const saveTasks = () => {
    fetch("http://127.0.0.1:8000/saveTaks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        TaskName: "sleeping",
        Status: "Completed",
      }),
    })
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((error) => console.error(error));
  };

  const editTasks = () => {
    fetch("http://127.0.0.1:8000//updateTaks/1", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        taskName: "Writting",
        status: "In Progress",
      }),
    })
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((error) => console.error(error));
  };

  const login = () => {
    fetch("http://127.0.0.1:8000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        UserName: "Admin",
        Password: 12345,
      }),
    })
      .then((res) => res.json())
      .then((data) => localStorage.setItem("token", data.accessToken))
      .catch((error) => console.error(error));
  };

  const verify_token = () => {
    fetch("/protected", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  };

  return (
    <>
      <div>{message}</div>
    </>
  );
};

export default CreateTasks;
