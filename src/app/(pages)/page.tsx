'use server'

import { Metadata } from "next/types";
import { Hello, Projects, WhoIam, Experience } from "@/components";
import { getAboutMe, getJobs, getProjects } from "@/actions";

export const metadata: Metadata = {
  title: "Carlos Huguez's Portfolio",
  description: "Portfolio where Carlos Huguez show his abilities, capacities, and experience.",
};

export default async function Home() {

	const { jobs }  = await getJobs();

	const { skills = [] } = await getAboutMe();

	const { projects = [] } = await getProjects(1, 3);

	return (
		<main className="bg-gray-50 min-h-screen">
			<Hello />

			<WhoIam skills={skills} />
      
			<Experience jobs={ jobs } />
      
			<Projects projects={ projects } />
		</main>
	);
}
