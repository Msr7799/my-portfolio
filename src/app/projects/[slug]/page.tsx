import ProjectDetail, { getProject, projectMetadata } from "@/components/ProjectDetail";
import { projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
    return projectMetadata(getProject((await params).slug), false);
}

export default async function Page({ params }: Props) {
    return <ProjectDetail project={getProject((await params).slug)} ar={false} />;
}
