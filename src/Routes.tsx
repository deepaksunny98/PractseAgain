import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import ContactForm from "./components/ContactForm";
import PhoneBookTable from "./components/PhoneBookTable";
import ResizableTable from "./components/ResizableTable";

const router = createBrowserRouter([
	{
		path: "/",
		element: <Layout />,
		children: [
			{ index: true, element: <ContactForm /> },
			{ path: "entries", element: <PhoneBookTable /> },
			{ path: "table", element: <ResizableTable /> },
		],
	},
]);

export default router;
