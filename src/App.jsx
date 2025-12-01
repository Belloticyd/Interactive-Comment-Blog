

import  {CommentProvider}  from "./context/CreateContext"
import Blog from "./component/Blog"

function App() {


  return (
    <CommentProvider>
      <main className="min-h-screen overflow-x-hidden">
        <div className="overflow-hidden">
         <Blog />
        </div>
      </main>
    </CommentProvider>
  );
}

export default App
