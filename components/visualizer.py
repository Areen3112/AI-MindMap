# components/visualizer.py

import networkx as nx
from pyvis.network import Network

def create_mindmap_graph(data: dict) -> nx.Graph:
    G = nx.Graph()

    def add_nodes_edges(subtree, parent=None):
        if isinstance(subtree, dict):
            for key, value in subtree.items():
                G.add_node(key)
                if parent:
                    G.add_edge(parent, key)
                add_nodes_edges(value, key)
        elif isinstance(subtree, list):
            for item in subtree:
                add_nodes_edges(item, parent)
        else:
            G.add_node(subtree)
            if parent:
                G.add_edge(parent, subtree)

    add_nodes_edges(data)
    return G


def render_interactive_mindmap(G: nx.Graph, output_file="mindmap.html") -> str:
    net = Network(height="700px", width="100%", bgcolor="#111111", font_color="white")
    net.from_nx(G)

    net.force_atlas_2based()
    net.show_buttons(filter_=['physics'])
    net.save_graph(output_file)

    return output_file
