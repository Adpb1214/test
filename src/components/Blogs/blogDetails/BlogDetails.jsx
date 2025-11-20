import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { axiosInstance, fetchBlogPic } from "../../../api/axiosInstance";
import { base_url, end_points } from "../../../api/Api";
import { getBlogDetails } from "../../../redux/toolkit/BlogDetailsSlice";
import { useDispatch, useSelector } from "react-redux";
import DOMPurify from "dompurify"; // Import DOMPurify
import {
  Avatar,
  Box,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Typography,
} from "@mui/material";
import axios from "axios";

const BlogDetails = () => {
  const { blogid } = useParams();
  console.log(blogid);
  const dispatch = useDispatch();
  const blogImageApi = end_points.blogImage;
  const { isLoading, data, error } = useSelector(
    (state) => state.blogDetailsStore
  );
  console.log(data)
  const usr = data.data;
  console.log(usr);
  const [com, setCom] = useState();
  const getComments = (comment) => {
    console.log(comment);
    axios
      .get(`${base_url}/comment/${blogid}`)
      .then((res) => setCom(res.data.post))
      .catch((err) => console.log(err));
  };
  useEffect(() => {
    getComments()
    dispatch(getBlogDetails(blogid));
  }, [setCom]);
  const comm=com?.comment?.comments.reverse()
  console.log(comm)
  // const sanitizedText = DOMPurify.sanitize(usr.postText); // Sanitize postText
  return (
    // <Box >
    //   {isLoading && <Typography>Loading...</Typography>}
    //   {error && <Typography color="error">{error}</Typography>}

    //         <Box key={usr._id} sx={{ padding: "15px", display: "flex", justifyContent: "center" }}>
    //           <List sx={{ width: '90%', bgcolor: 'background.paper', }}>
    //             <ListItem alignItems="flex-start">
    //               <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'row', gap: 2, paddingLeft: "85px" }}>
    //                 <ListItemAvatar >
    //                   <Avatar sx={{ height: 140, width: "160px" }} src={fetchBlogPic(usr.photo)} />
    //                 </ListItemAvatar>
    //                 <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
    //                   <ListItemText
    //                     secondary={
    //                       <React.Fragment>
    //                         <Typography gutterBottom variant="h5" component="div">
    //                           {usr.title}
    //                         </Typography>
    //                         {/* <div
    //                           dangerouslySetInnerHTML={{ __html: sanitizedText }} // Render sanitized HTML
    //                           style={{ color: '#666', fontSize: '14px' }}
    //                         /> */}
    //                       </React.Fragment>
    //                     }
    //                   />
    //                 </Box>
    //               </Box>
    //             </ListItem>
    //             <Divider variant="inset" component="li" />
    //           </List>
    //         </Box>
    // </Box>
    <>
      {/* <img src={`${blogImageApi}/${usr._id}`} alt="photo" /> */}
      <h1>{usr?.postText?.replace(/<[^>]*>/g, "")?.replace(/&nbsp;/g, " ")}</h1>
{
  comm?.map((cmnt,ind)=>(
    <p key={ind}>{cmnt.comment}- {cmnt.name}</p>
  ))
}
    </>
  );
};

export default BlogDetails;
