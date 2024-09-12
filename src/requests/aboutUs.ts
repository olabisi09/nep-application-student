import api from "../utils/api"

interface Response{
    message: string,
    statusCode: number,
}
interface AboutUs{
id: number,
      title: string,
      description: string,
      imageUrl:string
      activeStatus: boolean,
      isDeleted: boolean
}
interface GenericResponse extends Response{
    data: AboutUs[],
}
export const getAllAboutUs = async() => {
    return (await api.get('/AboutUsPage/GetAllAboutUs'))?.data as GenericResponse
}

export const getAllHistory = async() => {
    return (await api.get('/AboutUsPage/GetAllHistory'))?.data as GenericResponse
}

export const getAllManagement = async() => {
    return (await api.get('/AboutUsPage/GetAllSchoolMgt'))?.data as GenericResponse
}