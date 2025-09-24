import AddQuestion from './AddQuestion'
import styles from './TeacherInitial.module.css'
import TopBadge from './TopBadge'
const TeacherInitial = () => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.body}>
                <TopBadge marginBottom='16px'/>
                <div className={styles.heading}>
                    <h1 className='page_heading-main'>Let’s <span>Get Started</span></h1>
                    <p className='page_text-main'>you’ll have the ability to create and manage polls, ask questions, and monitor your students' responses in real-time.</p>
                </div>
                <div className={styles.questionWapper}>
                    <AddQuestion />
                </div>
            </div>
            <div className={styles.footer}>
                <button className='btn-primary'>Ask Question</button>
            </div>
        </div>
    )
}

export default TeacherInitial