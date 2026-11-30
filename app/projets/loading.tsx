import { Loader } from "@/components/loader";
export default function Loading() {
    return (<div className="mx-auto flex w-full max-w-2xl flex-1 items-center justify-center px-4 py-16">
      <Loader label="Chargement des projets…"/>
    </div>);
}
