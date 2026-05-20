import { Link } from "react-router";

const Navbar = () => {
	return (
		<nav className="navbar bg-primary text-primary-content">
			<div className="navbar-start">
				<a className="btn btn-ghost text-xl">Notes</a>
			</div>

			<div className="navbar-end">
				<Link to={"/create"} className="btn">
					Create
				</Link>
			</div>
		</nav>
	);
};

export default Navbar;
