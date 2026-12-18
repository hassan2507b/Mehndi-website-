import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title, children, align = 'center', light = false }) {
  const alignCls = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';
  return (
    <Reveal className={`flex flex-col max-w-2xl ${alignCls}`}>
      <span className={`eyebrow mb-2 ${light ? '!text-secondary-fixed' : ''}`}>{eyebrow}</span>
      <h2 className={`heading-section ${light ? '!text-surface-container-lowest' : ''}`}>{title}</h2>
      {children && (
        <p className={`font-body-md text-body-md mt-3 ${light ? 'text-surface-variant' : 'text-on-surface-variant'}`}>
          {children}
        </p>
      )}
    </Reveal>
  );
}
