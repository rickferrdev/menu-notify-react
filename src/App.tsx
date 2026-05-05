import type React from "react"

import Card from "./components/Notifications/Card/Card"
import Header from "./components/Notifications/Header/Header"

const App: React.FC = () => {
	const notifications = [
		{
			title: "Software under maintenance",
			description: "The notification service will be unavailable for a short maintenance window while we deploy stability improvements.",
			tags: ["Maintenance", "Backend", "Scheduled", "Release Up"],
		},
		{
			title: "New menu published",
			description: "A new lunch menu is now available for users subscribed to daily restaurant updates.",
			tags: ["Menu", "Published", "Lunch", "Users"],
		},
		{
			title: "Delivery delay detected",
			description: "Some notification deliveries are taking longer than expected due to a temporary provider slowdown.",
			tags: ["Warning", "Delivery", "Provider", "Monitoring", "High Priority"],
		},
	]

	return (
		<>
			<main className='bg-zinc-900 min-h-screen flex flex-col justify-center items-center p-4'>
				<section className='bg-zinc-800 border-2 border-zinc-700 p-4 sm:p-6 w-full max-w-2xl relative shadow-2xl shadow-zinc-600/30'>
					<Header />
					<div className='bg-zinc-900 border-2 border-zinc-700 p-4 w-full sm:p-6'>
						<div className='flex flex-col gap-4 sm:gap-6'>
							<Card {...notifications[0]} />
							<Card {...notifications[1]} />
							<Card {...notifications[2]} />
						</div>
					</div>
				</section>
			</main>
		</>
	)
}

export default App
