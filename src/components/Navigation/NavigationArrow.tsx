import { ArrowDownOutlined } from "@ant-design/icons";

export default function NavigationArrow({href}: {href: string}) {

    return <a
        href={href}
        className="hidden items-center justify-center border border-mahi-orange navigationArrow text-xl rounded-full lg:flex hover:border-slate-100"
    >
        <ArrowDownOutlined />
    </a>
}