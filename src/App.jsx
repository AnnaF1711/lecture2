import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App


//node modules זה בעצם תיקייה עם כל הספריות החיצוניות שמריצות את הריאקט
//דומה למייבן בג'אווה, זה בילד אין
//קורים בו המון דברים מאחורי הקלעים
//בקובץ app.jsx נעשה את כל הדברים בעצם, את כל התכנות
//כל אפליקציית ריאקט מתחילה מפה
//jsx זו סיומת של קבצים בריאקט
//קיצור של ג'אווה סקריפט xml , זה שילוב של ג'אווה סקריפט עם html
//בכל קובץ נכתוב אחד מהרכיבים שנמצאים בעמוד האינטרנט
//על מת להוסיף ספריות מבחוץ, נכנסים לקובץ package.json
//נכנסים לאתר npm לדוגמה recharts
//יש 2 דרכים להתקין: להדביק פקודה לטרמינל, או לחלופין להעתיק לדפנדנסיס ידנית מהאתר ואז כותבים בפקודה npm install (זה מעלים את הקו הצהוב ועושה פעולת סנכרון)