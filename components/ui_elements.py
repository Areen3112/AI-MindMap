# components/ui_elements.py

import streamlit as st

def render_header():
    st.markdown("""
        <h1 style='text-align: center; color: #4A90E2;'>🧠 AI Mind Map Architect</h1>
        <p style='text-align: center; font-size: 18px;'>
            Transform your raw ideas into structured, intelligent mind maps using Gemini AI.
        </p>
        <hr style='margin: 20px 0;' />
    """, unsafe_allow_html=True)

def render_footer():
    st.markdown("""
        <hr />
        <p style='text-align: center; font-size: 14px; color: gray;'>
            Built with ❤️ using Streamlit and Google Gemini | © 2025 Areen Joshi
        </p>
    """, unsafe_allow_html=True)

def user_input_form():
    with st.form(key="mindmap_input"):
        topic = st.text_input("🔍 Enter your topic or idea:", placeholder="e.g. Quantum Computing")
        depth = st.slider("🧩 Mind Map Depth", 1, 5, 3)
        submit = st.form_submit_button("Generate Mind Map")
    return topic, depth, submit
