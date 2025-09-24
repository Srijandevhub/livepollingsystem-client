import styles from './TopBadge.module.css'
import Star from '../assets/star.svg'

const TopBadge = ({ marginBottom = '0px' }) => {
    return (
        <span className={styles.badge} style={{ marginBottom }}>
            <img src={Star} alt="Star" />
            Intervue Poll
        </span>
    )
}

export default TopBadge