import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import { server } from "../constants/config";
import { useDispatch } from "react-redux";
import { userNotExists } from "../redux/reducers/auth";

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    const { data } = await axios.get(`${server}/api/v1/users/logout`, {
      withCredentials: true,
    });
    if (data) {
      toast.success(data.msg);
    }
    dispatch(userNotExists());
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Navbar */}
      <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Assessment Management System</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 items-center justify-center">
        <div className="bg-white shadow-md rounded-lg p-8 w-96 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Welcome 🎉</h2>
          <p className="text-gray-600 mb-6">
            You can generate health assessment reports here.
          </p>
          <button
            onClick={() => navigate("/report")}
            className="bg-green-500 text-white px-6 py-3 rounded-md hover:bg-green-600 transition"
          >
            Generate Report
          </button>
        </div>
      </main>
    </div>
  );
};

export default Home;
