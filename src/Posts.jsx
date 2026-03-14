import { useEffect, useState } from "react";
import { deletePost, getPost, updatePost } from "./Components/PostApi";
import { Form } from "./Form";

export const Posts = () => {
  const [data, setData] = useState([]);
  const [updateData, setUpdateData] = useState({});

  //   getPost
  const getPostData = async () => {
    const res = await getPost();
    console.log(res.data);
    setData(res.data);
  };

  useEffect(() => {
    getPostData();
  }, []);

  //   Delete Data
  const handleDelete = async (id) => {
    const res = await deletePost(id);
    console.log(res.data);
    setData(data.filter((cur) => cur.id !== id));
  };

  // Update Data
  const handleEdit = (cur) => {
    setUpdateData(cur);
  };

  return (
    <div>
      <Form
        data={data}
        setData={setData}
        updateData={updateData}
        setUpdateData={setUpdateData}
      />
      <div className="post-container">
        {data.map((cur, i) => {
          const { id, body, title } = cur;

          return (
            <div className="card" key={id}>
              <h3>{i + 1}</h3>
              <h3>
                <b>Title:</b> {title}
              </h3>
              <p>
                <b>Body:</b> {body}
              </p>

              <div className="btn-group">
                <button className="edit" onClick={() => handleEdit(cur)}>
                  Edit
                </button>
                <button className="delete" onClick={() => handleDelete(id)}>
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
