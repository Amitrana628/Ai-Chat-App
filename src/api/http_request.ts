import axios from 'axios';
import { Open_Ai_Key } from '../keys/keys';
import { Alert } from 'react-native';

const openaiURL = "https://api.openai.com/v1/chat/completions";

export const getOpenApiResponse = async(msg :string)=>{
  try {
    const response =  await axios.post(openaiURL,{
  model:"gpt-4o",
  messages:[
    {
      content:msg,
      role:"user"
    }
  ]
 },{
  headers:{
        Authorization: `Bearer ${Open_Ai_Key}`,
        'Content-Type': 'application/json',
  }
 }
);
return response.data.choices[0].message.content
    
  } catch (error) {
    const errormessage = error?.message;
    Alert.alert(errormessage);
    
  }
 

}