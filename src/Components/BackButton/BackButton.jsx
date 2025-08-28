import { Button } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const BackButton = () => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1); // Navigates one step back in the history stack
  };

  return (
    <Button
      onClick={handleBackClick}
      color="blue"
      className="bg-blue-600 hover:bg-blue-700 transition-shadow shadow-md hover:shadow-lg ml-auto mb-4"
    >
      <FaArrowLeft className="mr-2" />
      Back
    </Button>
  );
};

export default BackButton;