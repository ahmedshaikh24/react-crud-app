import { useEffect, useState } from "react";
import { addPost, updatePost } from "./Components/PostApi";

export const Form = ({ data, setData, updateData, setUpdateData }) => {
  const [addData, setAddData] = useState({
    title: "",
    body: "",
  });

  let isEmpty = !updateData || Object.keys(updateData).length === 0;

  useEffect(() => {
    updateData &&
      setAddData({
        title: updateData.title || "",
        body: updateData.body || "",
      });
  }, [updateData]);

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setAddData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  // add data
  const handleAdd = async () => {
    const res = await addPost(addData);
    setData([...data, res.data]);
    setAddData({ title: "", body: "" });
  };

  const updatePostData = async () => {
    const res = await updatePost(updateData.id, addData);
    console.log(res);

    setData((prev) => {
      return prev.map((cur) => {
        return updateData.id === cur.id ? res.data : cur;
      });
    });
    setAddData({ title: "", body: "" });
    setUpdateData({});
  };

  const submit = (e) => {
    e.preventDefault();
    const action = e.nativeEvent.submitter.value;
    if (action === "ADD") {
      handleAdd();
    } else if (action === "EDIT") {
      updatePostData();
    }
  };

  return (
    <>
      <form onSubmit={submit}>
        <input
          type="text"
          name="title"
          placeholder="Add Title"
          value={addData.title}
          onChange={(e) => handleChange(e)}
        />

        <input
          type="text"
          name="body"
          placeholder="Add Post"
          value={addData.body}
          onChange={(e) => handleChange(e)}
        />

        <button type="submit" value={isEmpty ? "ADD" : "EDIT"}>
          {isEmpty ? "ADD" : "EDIT"}
        </button>
      </form>
    </>
  );
};
