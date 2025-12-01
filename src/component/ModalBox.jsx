import { px } from "framer-motion"





export const ModalBox = ({isOpen, onClose, children}) => {

    // To Check if it is not Open
    if(!isOpen) return null //Dont do anything if it is not open



    return (

        <div className="mx-auto p-5 flex flex-col  w-['90px'] h-['50px'] bg-white justify-center items-center inset-0  bg-opacity-60 z-50 transform transition-all duration-600 scale-95 hover:scale-100 rounded-lg"
            onClick={onClose} //Close it when click outside the box
        >
            {/* <div className=" rounded-lg shadow-lg w-['20px'] max-w-md p-6 relative"
                onClick={(e) =>e.stopPropagation()} //Prevent close when clicking inside the MPDALbOX
            > */}
                {/* Start of close Button */ }
                 {/* <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-700">
                    ✖
                </button>  */}
                {/* End of close Button */}
            {/* </div> */}

            {/* Start of the children of ModalBox */}
            {children}
            {/* End of the children of ModalBox */}

        </div>
    );


};
// export default Blog;