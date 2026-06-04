import Link from "next/link";

export default function ErrorPage() {
	return (
		<div style={styles.container}>
			<div style={styles.box}>
				<h1 style={styles.code}>404</h1>

				<h2 style={styles.title}>Page Not Found</h2>

				<p style={styles.text}>The page you’re looking for doesn’t exist or has been moved.</p>

				<Link href='/' style={styles.link}>
					Go Home
				</Link>
			</div>

			<style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }

        @keyframes glow {
          0% { text-shadow: 0 0 10px #3b82f6; }
          50% { text-shadow: 0 0 30px #3b82f6; }
          100% { text-shadow: 0 0 10px #3b82f6; }
        }
      `}</style>
		</div>
	);
}

const styles = {
	container: {
		height: "100vh",
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
		background: "radial-gradient(circle, #0f172a, #000)",
		color: "white",
		textAlign: "center",
		padding: "20px",
	},

	box: {
		animation: "float 3s ease-in-out infinite",
	},

	code: {
		fontSize: "140px",
		margin: 0,
		fontWeight: "900",
		color: "#3b82f6", // blue instead of red
		animation: "glow 2s infinite",
	},

	title: {
		fontSize: "32px",
		margin: "10px 0",
	},

	text: {
		fontSize: "16px",
		opacity: 0.7,
		marginBottom: "20px",
	},

	link: {
		display: "inline-block",
		padding: "12px 24px",
		background: "#3b82f6", // blue instead of red
		color: "white",
		borderRadius: "8px",
		textDecoration: "none",
		fontWeight: "bold",
	},
};
