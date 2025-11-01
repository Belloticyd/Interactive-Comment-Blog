

import  {CommentProvider}  from "./context/CreateContext"
import Blog from "./component/Blog"

function App() {


  return (
    <CommentProvider>
      <Blog />
    </CommentProvider>
  );
}

export default App
