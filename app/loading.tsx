import styles from "@/app/loading.module.css";

export default function Loading() {
  return (
    <div className={styles.loaderBackground}>
      <span className={styles.loader}></span>
      <span>Preparing your shuttle...</span>
    </div>
  );
}
