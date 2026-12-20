import { useState, type FormEvent } from "react"

type Report = { id: number; place: string; problem: string }

const initialReports: Report[] = [
  { id: 2, place: "圖書館 2 樓", problem: "飲水機不出水" },
  { id: 1, place: "教學大樓 301 教室", problem: "投影機無法開機" },
]

export default function App() {
  const [reports, setReports] = useState(initialReports)
  const [place, setPlace] = useState("")
  const [problem, setProblem] = useState("")
  const [message, setMessage] = useState("")

  function submitReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!place.trim()) {
      setMessage("請填寫地點")
      return
    }
    if (!problem.trim()) {
      setMessage("請填寫問題")
      return
    }

    // 目前只能新增，因此用筆數加一當作暫時的編號。下週改用資料庫產生的識別碼。
    const report = { id: reports.length + 1, place: place.trim(), problem: problem.trim() }
    setReports([report, ...reports])
    setMessage(`已回報「${report.place}」的問題`)
    setPlace("")
    setProblem("")
  }

  return (
    <main>
      <header><strong>校園報修回報站</strong><span>設備壞了，大家都查得到</span></header>
      <h1>看到東西壞了？先查，再回報</h1>
      <div className="columns">
        <form onSubmit={submitReport}>
          <h2>回報問題</h2>
          <label>地點
            <input value={place} placeholder="例如：圖書館 2 樓"
              onChange={e => setPlace(e.target.value)} />
          </label>
          <label>問題
            <input value={problem} placeholder="例如：飲水機不出水"
              onChange={e => setProblem(e.target.value)} />
          </label>
          <button>送出回報</button>
          <div role="status">{message}</div>
        </form>
        <section>
          <h2>最新回報 <small>共 {reports.length} 件</small></h2>
          <ul>
            {reports.map(report => (
              <li key={report.id}>
                <i aria-hidden="true">{String(report.id).padStart(2, "0")}</i>
                <b>{report.place}</b>
                <span>{report.problem}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <footer>第一版原型 · 資料暫存在這個分頁，重新整理會回到最初兩件回報。</footer>
    </main>
  )
}
