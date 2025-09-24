import { useState } from "react"
import styles from "./Landing.module.css"
import TopBadge from "./TopBadge"
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setUserRole } from "../utils/userSlice";

const Landing = () => {
    const [role, setRole] = useState("student");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const handleStart = () => {
        dispatch(setUserRole({ role: role }));
        navigate("/get-started");
    }
    return (
        <div className={styles.wrapper}>
            <TopBadge marginBottom={"26px"}/>
            <div className={styles.contentMiddle}>
                <h1 className="page_heading-main">Welcome to the <span>Live Polling System</span></h1>
                <p className="page_text-main">Please select the role that best describes you to begin using the live polling system</p>
            </div>
            <div className={styles.contentBottom}>
                <div className={styles.row}>
                    <div className={styles.col}>
                        <div className={`${styles.bxTop} ${role === 'student' ? styles.active : ''}`} onClick={() => setRole('student')}>
                            <div className={styles.bxInner}>
                                <h2 className={styles.bxHeading}>I'm a Student</h2>
                                <p className={styles.bxText}>Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
                            </div>
                        </div>
                    </div>
                    <div className={styles.col}>
                        <div className={`${styles.bxTop} ${role === 'teacher' ? styles.active : ""}`} onClick={() => setRole('teacher')}>
                            <div className={styles.bxInner}>
                                <h2 className={styles.bxHeading}>I’m a Teacher</h2>
                                <p className={styles.bxText}>Submit answers and view live poll results in real-time.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.footer}>
                <button className="btn-primary" onClick={handleStart}>Continue</button>
            </div>
        </div>
    )
}

export default Landing