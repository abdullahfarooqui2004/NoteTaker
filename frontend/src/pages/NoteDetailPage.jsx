import { useState, useEffect } from "react";
import { setNavigate, useParams, Link } from "react-router";
import toast from "react-hot-toast";
import api from "../lib/axios";
import { LoaderIcon, ArrowLeftIcon } from "lucide-react";



const NoteDetailPage = () => {
	const [note, setNotes] = useState(null);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);

	const navigate = setNavigate();
	const { id } = useParams();

    const handleDelete = () => {

    }

	useEffect(() => {
		const fetchNote = async () => {
			try {
				const res = await api.get(`/notes/${id}`);
				setNotes(res.data);
			} catch (error) {
				console.error("Error in fetching note : ", error);
				toast.error("Failed to fetch the note");
			} finally {
				setLoading(false);
			}
		};

		fetchNote();
	}, [id]);

    if(loading){
        return (
            <>
                <div className="min-h-screen bg-base-200 flex items-center justify-center">
                    <LoaderIcon className="animate-spin size-10" />
                </div>
            </>
        )
    }

	return (
		<>
			<div className="min-h-screen bg-base-200">
				<div className="container mx-auto px-4 py-8">
					<div className="flex items-center justify-between mb-6">
						<Link to="/" className="btn btn-ghost">
							<ArrowLeftIcon className="h-5 w-5" />
						</Link>
					</div>
				</div>
			</div>
		</>
	);
};

export default NoteDetailPage;
