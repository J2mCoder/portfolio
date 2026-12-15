# Portfolio

The personal site of Jean de Dieu Mbumba (J2mCoder): who he is, what he builds, and how to reach him. A single bounded context.

## Language

**Portfolio**:
The site as a whole, in every form it takes — browser tabs and installed applications alike.

_Avoid_: website, app, site

**Visitor**:
A person reading the **Portfolio**, whether online or from an installed application.

_Avoid_: user, client

**Installed application**:
The **Portfolio** opened from a home-screen icon rather than a browser tab.

_Avoid_: PWA, app, native app

**Offline**:
The state of a **Visitor** whose **Portfolio** is served without a network connection.

**Project**:
An entry describing something built, with a name, a description, tags and links.

_Avoid_: repo, repository, work

**Project list**:
The index of every **Project**, at `/projets`.

_Avoid_: projects page, catalogue

**Project page**:
The detailed view of a single **Project**, at `/projets/{slug}`.

_Avoid_: project detail, case study

**CV**:
The professional history, skills and selected **Projects** presented as a résumé. The **Portfolio** publishes it in two distinct forms, and saying "the CV" without naming the form is ambiguous.

_Avoid_: resume, curriculum vitae

**CV page**:
The HTML rendering of the **CV**, at `/cv`.

**CV document**:
The PDF rendering of the **CV**, at `/cv.pdf`, meant to be downloaded and forwarded.

_Avoid_: the PDF, the CV file
