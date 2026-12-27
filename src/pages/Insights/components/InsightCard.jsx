import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function InsightCard({ card }) {
    return <article className="insight-card">
        <Link to={card.path} className="insight-card-image" tabIndex={-1} aria-hidden="true"><img src={card.image} alt="" loading="lazy" width="1600" height="1000" /></Link>
        <div className="insight-card-content">
            <p className="insight-eyebrow">{card.type}</p>
            <h3><Link to={card.path}>{card.title}</Link></h3>
            <p className="insight-card-description">{card.description}</p>
            <div className="insight-card-actions"><Link to={card.path}>Read more <ArrowUpRight size={17} aria-hidden="true" /></Link>
                {card.downloadPath && <a href={card.downloadPath} download>PDF <ArrowDownToLine size={16} aria-hidden="true" /><span className="sr-only">: {card.title}</span></a>}
            </div>
        </div>
    </article>;
}
