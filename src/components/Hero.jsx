import { Icon } from './Icon.jsx';
import Photo from './Photo.jsx';
import { OpenStatus } from './Store.jsx';

/* Page opening: text and a panel (children) on the left, a photo card or `aside` on the right */
export default function Hero({
  id,
  badge,
  title,
  hindi,
  lead,
  photo,
  alt,
  icon = 'shield',
  caption,
  captionNote,
  aside,
  children,
}) {
  return (
    <section className="h-hero" id={id}>
      <div>
        <p className="pill">
          {badge ?? (
            <>
              <i />
              <OpenStatus />
            </>
          )}
        </p>
        <h1>{title}</h1>
        {hindi && (
          <p className="hi" lang="hi">
            {hindi}
          </p>
        )}
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
      {aside ?? (
        <figure>
          <Photo name={photo} alt={alt} width={1000} height={860} first />
          <figcaption>
            <Icon name={icon} />
            <span>{caption}</span>
            {captionNote && <small>{captionNote}</small>}
          </figcaption>
        </figure>
      )}
    </section>
  );
}
