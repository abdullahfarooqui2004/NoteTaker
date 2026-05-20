import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import NoteCard from "../components/NoteCard";
import api from "../lib/axios";

const HomePage = () => {
	const [notes, setNotes] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchNotes = async () => {
			try {
				const res = await api.get("/notes");
				console.log(res.data);
				setNotes(res.data);
			} catch (e) {
				console.error("Error fetching data : ", e);
			} finally {
				setLoading(false);
			}
		};

		fetchNotes();
	}, []);

	return (
		<>
			<Navbar />
			<div className="max-w-7xl mx-auto p-4 mt-6">
				{loading && (
					<div className="text-center text-primary py-10">
						Loading Notes...
					</div>
				)}

				{notes.length > 0 ? (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{notes.map((note) => (
							<NoteCard key={note._id} note={note} setNotes={setNotes} />
						))}
					</div>
				) : (
					!loading && (
						<div className="text-center text-muted py-10">
							No notes found.
						</div>
					)
				)}
			</div>
		</>
	);
};

export default HomePage;
