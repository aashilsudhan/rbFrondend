import axiosService from "../api/axiosService"

export const  addResumeAPI=async(reqBody)=>{
    return await axiosService('POST','/resume',reqBody)
}

export const displayResumeAPI=async ()=>{
    return await axiosService('GET','/resume',{})
}

export const deleteResumeAPI=async(id)=>{
    return await axiosService('DELETE',`/resume/${id}`,{})
}

export const viewResumeAPI=async(id)=>{
    return await axiosService('GET',`/resume/${id}`,{})
}
export const editResumAPI=async(id,reqbody)=>{
    return await axiosService('PUT',`/resume/${id}`,reqbody)
}  
export const  downloadResumeAPI=async(reqBody)=>{
    return await axiosService('POST','/history',reqBody)
} 
export const displayDownloadAPI=async()=>{
    return await axiosService('GET','/history',{})
}
export const uploadToCloudinary=async(imagedata)=>{
    const formData=new FormData()
    formData.append("file",imagedata)
    formData.append(
        "upload_preset",
        "resume_builder"
    )
    const response=await fetch('https://api.cloudinary.com/v1_1/fu5rxedm/image/upload',{
        method:'POST',
        body:formData
})
    const result=await response.json()
    return result
}