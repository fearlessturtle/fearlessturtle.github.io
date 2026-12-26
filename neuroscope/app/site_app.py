"""NeuroScope inside a web page.

The app itself is unchanged and comes from neuroscope.zip. A browser has no
threads and no server, so this file replaces only what needs them. It also
loads the example recording, so that every page has something to show.
"""

import importlib.util
import os

import numpy as np
import streamlit as st
import streamlit.components.v1 as components

from neuroscope.ui import pixel, scenes, shell, state
from neuroscope.ui.learning import common, jobs
from neuroscope.ui.pages.dashboard import load_array

FIRST = os.environ.get("NEUROSCOPE_PAGE") or "Dashboard"
FILES = os.environ["NEUROSCOPE_FILES"]


class Now(jobs.Job):
    """The experiment runs at once, because there is no second thread."""

    def __init__(self, title, key, work):
        self.title, self.key = title, key
        self.share, self.result, self.error = 0.0, None, ""
        self._work = work
        self._run()

    def _progress(self, share):
        self.share = share

    @property
    def running(self):
        return False

    def stop(self):
        pass

    def wait(self, timeout_s=None):
        pass


def once() -> None:
    """The changes, made one time for the whole run of the app."""
    if getattr(shell, "in_page", False):
        return
    shell.in_page = True
    common.Job = Now
    # the piano stands at the top of the menu, where visitors see it
    piano = "Neurons at the Piano"
    shell.PAGES["Overview"][piano] = shell.PAGES["Neural Learning Lab"].pop(
        piano
    )
    # Python in a browser has 32-bit indexes, and counts are 64-bit
    repeat = np.repeat
    np.repeat = lambda a, repeats, axis=None: repeat(
        a, np.asarray(repeats).astype(np.intp), axis
    )
    # the 3D world is the page around this one
    state.has_world = lambda: False
    scenes._component = components.declare_component(
        "neuroscope_scene", url=f"{FILES}scenes/index.html"
    )

    page = st.Page
    st.Page = lambda run, *, title, default=False, **more: page(
        run, title=title, default=title == FIRST, **more
    )

    pair = pixel._pair()
    pixel._pair = lambda: lambda key, data: pair(
        key=key, data={**data, "films": f"{FILES}scenes/"}
    )

    show = shell._show

    def show_with_example(title: str) -> None:
        needs = next(g[title] for g in shell.PAGES.values() if title in g)[2]
        if (needs or title == "Dashboard") and state.active() is None:
            load_array()
            st.rerun()
        if title == "Data Export" and not (
            importlib.util.find_spec("matplotlib")
        ):
            st.title(title)
            st.info("The drawing library is still loading. This page opens "
                    "by itself in a few seconds.")
            time_out()
            return
        show(title)

    shell._show = show_with_example


@st.fragment(run_every=2.0)
def time_out() -> None:
    importlib.invalidate_caches()
    if importlib.util.find_spec("matplotlib"):
        st.rerun()


once()
shell.run()
