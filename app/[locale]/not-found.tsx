import type { CSSProperties } from 'react';

const styles = {
  error: {
    fontFamily:
      'system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji"',
    height: '100vh',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  desc: { display: 'inline-block' },
  h1: {
    display: 'inline-block',
    margin: '0 20px 0 0',
    padding: '0 23px 0 0',
    fontSize: 24,
    fontWeight: 500,
    verticalAlign: 'top',
    lineHeight: '49px',
  },
  h2: { fontSize: 14, fontWeight: 400, lineHeight: '49px', margin: 0 },
} satisfies Record<string, CSSProperties>;

/**
 * Next's built-in 404, reproduced as it is. With the root layout under
 * `[locale]`, the built-in one is rendered above it — outside `<html>`, so
 * as an empty document. A `not-found` file at this level is what puts the 404
 * back inside the site layout, between the header and the footer.
 *
 * Markup and styles are a copy of Next's own, so the page did not change when
 * the layout moved. It is not a design: replace it freely.
 */
export default function NotFound() {
  return (
    <>
      <title>404: This page could not be found.</title>
      <div style={styles.error}>
        <div>
          <style
            dangerouslySetInnerHTML={{
              __html:
                'body{color:#000;background:#fff;margin:0}.next-error-h1{border-right:1px solid rgba(0,0,0,.3)}@media (prefers-color-scheme:dark){body{color:#fff;background:#000}.next-error-h1{border-right:1px solid rgba(255,255,255,.3)}}',
            }}
          />
          <h1 className="next-error-h1" style={styles.h1}>
            404
          </h1>
          <div style={styles.desc}>
            <h2 style={styles.h2}>This page could not be found.</h2>
          </div>
        </div>
      </div>
    </>
  );
}
