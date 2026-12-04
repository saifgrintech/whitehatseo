import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import Sidebar from "../../Sidebar";
import DashNav from "../../DashNav";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import SmallCard from "../SmallCard";
import FootDash from "../../FootDash";

const BASE_URL = process.env.REACT_APP_URL;

const EditSingleBlog = () => {
  const { id } = useParams();
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [removedImages, setRemovedImages] = useState([]); // Track removed images
  const [heading, setHeading] = useState("");
  const [description, setDescription] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [faqs, setFaqs] = useState([{ question: "", answer: "" }]);
  

  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/single-blog/${id}`);
        const { images, heading, description, faqs: savedFaqs } = response.data;

        const imagePaths = images.map((image) => `/singleblogimg/${image}`);
        setImages(images); // Store original image filenames
        setImagePreviews(imagePaths);
        setHeading(heading);
        setDescription(description);

        setFaqs(
          savedFaqs && savedFaqs.length
            ? savedFaqs
            : [{ question: "", answer: "" }]
        );

      } catch (error) {
        console.error("Error fetching blog data:", error);
        setErrorMessage("Error fetching blog data. Please try again.");
      }
    };

    fetchBlogData();
  }, [id]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImagePaths = files.map((file) => URL.createObjectURL(file));

    setImages((prev) => [...prev, ...newImagePaths]);
    setImagePreviews((prev) => [...prev, ...newImagePaths]);
    setUploadedFiles((prev) => [...prev, ...files]);
  };

  const handleRemoveImage = (index) => {
    const removedImage = images[index]; // Get the original filename
    setRemovedImages((prev) => [...prev, removedImage]); // Track removed images

    setImages((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
    
    // Also remove from uploadedFiles if the file exists there
    const updatedUploadedFiles = uploadedFiles.filter((_, i) => i !== index);
    setUploadedFiles(updatedUploadedFiles);
  };


  const handleFaqChange = (index, field, value) => {
    setFaqs((prev) =>
      prev.map((faq, i) => (i === index ? { ...faq, [field]: value } : faq))
    );
  };

  const addFaq = () => setFaqs((prev) => [...prev, { question: "", answer: "" }]);

  const removeFaq = (index) =>
    setFaqs((prev) => prev.filter((_, i) => i !== index));


  // HandleSubmit  function

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      const formData = new FormData();
  
      // Append newly uploaded files
      uploadedFiles.forEach((file) => {
        formData.append("images", file);
      });
  
      // Append removed images as a JSON string
      formData.append("removedImages", JSON.stringify(removedImages));
  
      formData.append("heading", heading);
      formData.append("description", description);

      formData.append("faqs", JSON.stringify(faqs));
  
      // Send the PUT request to update the blog
      const response = await axios.put(`${BASE_URL}/single-blog/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
  
      // Success message
      if (response.status === 200) {
        setSuccessMessage("Single Blog updated successfully!");  // Set your success message
        setErrorMessage(null);  // Clear any error message
      }
  
      // Optionally, you can reset the form or states if needed
      setUploadedFiles([]); // Reset uploaded files
      setRemovedImages([]); // Reset removed images
      // setHeading("");       
      // setDescription("");   

      setTimeout(() => {
        setSuccessMessage("");
      }, 5000);
  
    } catch (error) {
      // Error handling
      if (error.response && error.response.data.message) {
        setErrorMessage(error.response.data.message);  // Set the error message from the backend
      } else {
        setErrorMessage("An error occurred while updating the blog."); // Default error message
      }
      setSuccessMessage(null);  // Clear any success message

      setTimeout(() => {
        setErrorMessage("");
      }, 5000);
      
    }
  };
  
  
  const modules = {
    toolbar: [
      [{ header: "1" },  { header: "2" }, { header: "3" }, { font: [] }],
      [{ size: [] }],
      ["bold", "italic", "underline", "strike", "blockquote"],
      [
        { list: "ordered" },
        { list: "bullet" },
        { indent: "-1" },
        { indent: "+1" },
      ],
      ["link", "image", "audio", "video" ],
      ["clean"],
    ],
  };

  const formats = [
    "header",
    "font",
    "size",
    "bold",
    "italic",
    "underline",
    "strike",
    "blockquote",
    "list",
    "bullet",
    "indent",
    "link",
    "image",
    "audio", 
    "video",
  ];

  return (
    <div className="main_wrapper">
      <Sidebar />
      <div className="main_content">
        <DashNav />
        <div className="container-fluid mt-3 pb-5 mb-5">
          <div className="py-3">
            <div className="container-fluid d-flex justify-content-between">
              <h4 className="mb-0">Edit Single Blog</h4>
              <Link to="/singleblog-list" className="btn btn-warning btn-sm">
                All Blogs
              </Link>
            </div>
          </div>
          <div className="mt-4">
            <form onSubmit={handleSubmit}>
              <div className="d-flex flex-wrap">
                <div className="col-md-8 col-12 px-2 mb-4 mb-md-0">
                  <div className="bg-white p-4">
                    <div className="mb-3">
                      <label htmlFor="heading" className="form-label">
                        Heading
                      </label>
                      <input
                        className="form-control"
                        type="text"
                        id="heading"
                        value={heading}
                        onChange={(e) => setHeading(e.target.value)}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="description" className="form-label">
                        Description
                      </label>
                      <ReactQuill
                        theme="snow"
                        value={description}
                        onChange={(content) => setDescription(content)}
                        modules={modules}
                        formats={formats}
                        id="description"
                      />
                    </div>

                    <div className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <label className="form-label mb-0">FAQs</label>
                        <button
                          type="button"
                          className="btn btn-outline-primary btn-sm rounded-0"
                          onClick={addFaq}
                        >
                          + Add FAQ
                        </button>
                      </div>

                      {faqs.map((faq, index) => (
                        <div key={index} className="border p-3 mb-3 position-relative">
                          <div className="d-flex justify-content-between mb-2">
                            <strong>FAQ {index + 1}</strong>
                            {faqs.length > 1 && (
                              <button
                                type="button"
                                className="btn btn-danger btn-sm rounded-0"
                                onClick={() => removeFaq(index)}
                              >
                                Remove
                              </button>
                            )}
                          </div>
                          <input
                            type="text"
                            className="form-control mb-2"
                            placeholder="Question"
                            value={faq.question}
                            onChange={(e) => handleFaqChange(index, "question", e.target.value)}
                          />
                          <textarea
                            className="form-control"
                            rows="3"
                            placeholder="Answer"
                            value={faq.answer}
                            onChange={(e) => handleFaqChange(index, "answer", e.target.value)}
                          />
                        </div>
                      ))}
                    </div>

                  </div>
                </div>

                <div className="col-md-4 px-2">
                  <SmallCard />
                  <div className="bg-white p-4">
                    
                    {/* <div className="mb-3">
                      <label htmlFor="image" className="form-label">
                        Images
                      </label>
                      <div className="py-3 d-flex flex-wrap">
                        {imagePreviews.map((preview, index) => (
                          <div key={index} style={{ position: "relative" }}>
                            <img
                              src={preview}
                              alt={`Preview ${index}`}
                              style={{
                                height: "70px",
                                width: "70px",
                                objectFit: "cover",
                                marginRight: "10px",
                              }}
                              className="img-fluid mb-3"
                            />
                            <button
                              type="button"
                              onClick={() => handleRemoveImage(index)}
                              style={{
                                position: "absolute",
                                top: "-8px",
                                right: "5px",
                                background: "red",
                                color: "white",
                                border: "none",
                                borderRadius: "50%",
                                cursor: "pointer",
                                padding: "1px 5px",
                                fontSize: "10px",
                              }}
                            >
                              X
                            </button>
                          </div>
                        ))}
                      </div>
                      <input
                        className="form-control"
                        type="file"
                        id="image"
                        name="images"
                        onChange={handleImageUpload}
                        accept="image/*"
                        multiple
                       
                      />

                    

                    </div> */}

                    <button type="submit" className="btn btn-primary rounded-0 mt-3">
                      Update
                    </button>

                    {successMessage && ( <h6 className="text-success mt-3">{successMessage}</h6> )}
                    {errorMessage && ( <h6 className="text-danger mt-3">{errorMessage}</h6> )}
                  </div>


                </div>
              </div>
            </form>
          </div>
        </div>

        <FootDash />
      </div>
    </div>
  );
};

export default EditSingleBlog;
