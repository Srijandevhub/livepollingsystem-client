import { useSelector } from "react-redux"
import TeacherInitial from "../components/TeacherInitial";

const GetStartedPage = () => {
    const role = useSelector((state) => state.user.role);
    if (role === 'teacher') {
        return <TeacherInitial />
    }
}

export default GetStartedPage