import LogoAeco from '../LogoAeco/logo';
import styles from './loadingScreen.module.css';

export default function LoadingScreen() {
  return (
    <div className={styles.loadingContainer}>
      <div className={styles.logoContainer}>
        <LogoAeco 
          colorMain="#000000" 
          colorSecondary="#808080" 
          className={styles.logo}
        />
      </div>
      
      <div className={styles.loadingIndicator}>
        <div className={styles.loadingText}>Cargando</div>
        <div className={styles.loadingDots}>
          <span className={styles.dot}></span>
          <span className={styles.dot}></span>
          <span className={styles.dot}></span>
        </div>
      </div>
    </div>
  );
}