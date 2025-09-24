import { useEffect, useState } from 'react'
import styles from './AddQuestion.module.css'
import SecondDropDown from './SecondDropDown'

const AddQuestion = () => {
    const [count, setCount] = useState(0);
    const [question, setQuestion] = useState("");
    const [options, setOptions] = useState([
        {
            value: "",
            isCorrect: false
        },
        {
            value: "",
            isCorrect: false
        }
    ])
    useEffect(() => {
        setCount(question.length);
    }, [question])
    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <h2>Enter your question</h2>
                <SecondDropDown />
            </div>
            <div className={styles.body}>
                <textarea className={styles.textarea} value={question} onChange={(e) => {
                    const newValue = e.target.value;
                    if (newValue.length <= 100) {
                    setQuestion(newValue);
                    }
                }}></textarea>
                <span className={styles.count}>{count}/100</span>
            </div>
            {
                options.length > 0 &&
                <>
                    <div className={styles.row}>
                        <div className={styles.col}>

                        </div>
                    </div>
                </>
            }
            <div className={styles.options}>
                
            </div>
        </div>
    )
}

export default AddQuestion