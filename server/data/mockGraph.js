const nodes = [
  // Files (5)
  {
    id: "file-1",
    label: "train.py",
    type: "File",
    metadata: {
      description: "Main training script for the ML pipeline",
      language: "Python",
      lines: 245,
    },
  },
  {
    id: "file-2",
    label: "model.py",
    type: "File",
    metadata: {
      description: "Neural network model definitions",
      language: "Python",
      lines: 180,
    },
  },
  {
    id: "file-3",
    label: "data_loader.py",
    type: "File",
    metadata: {
      description: "Dataset loading and preprocessing utilities",
      language: "Python",
      lines: 132,
    },
  },
  {
    id: "file-4",
    label: "evaluate.py",
    type: "File",
    metadata: {
      description: "Model evaluation and metrics computation",
      language: "Python",
      lines: 98,
    },
  },
  {
    id: "file-5",
    label: "utils.py",
    type: "File",
    metadata: {
      description: "Shared utility functions and configuration helpers",
      language: "Python",
      lines: 67,
    },
  },

  // Classes (3)
  {
    id: "class-1",
    label: "TransformerEncoder",
    type: "Class",
    metadata: {
      description: "Multi-head self-attention encoder block",
      parent: "nn.Module",
      methods: ["forward", "init_weights", "attention"],
    },
  },
  {
    id: "class-2",
    label: "CodeDataset",
    type: "Class",
    metadata: {
      description: "PyTorch Dataset for tokenized source code",
      parent: "Dataset",
      methods: ["__getitem__", "__len__", "tokenize"],
    },
  },
  {
    id: "class-3",
    label: "CodeClassifier",
    type: "Class",
    metadata: {
      description: "Classifier head that extends the encoder for code categorization",
      parent: "TransformerEncoder",
      methods: ["forward", "predict", "classify"],
    },
  },

  // Functions (3)
  {
    id: "func-1",
    label: "train_epoch()",
    type: "Function",
    metadata: {
      description: "Runs one full training epoch over the dataset",
      parameters: ["model", "dataloader", "optimizer", "criterion"],
      returns: "float (avg loss)",
    },
  },
  {
    id: "func-2",
    label: "compute_metrics()",
    type: "Function",
    metadata: {
      description: "Computes precision, recall, F1, and accuracy",
      parameters: ["predictions", "labels"],
      returns: "dict",
    },
  },
  {
    id: "func-3",
    label: "load_config()",
    type: "Function",
    metadata: {
      description: "Loads YAML configuration and merges CLI overrides",
      parameters: ["config_path", "overrides"],
      returns: "dict",
    },
  },

  // Concepts (2)
  {
    id: "concept-1",
    label: "Self-Attention",
    type: "Concept",
    metadata: {
      summary:
        "Mechanism that allows each token to attend to all other tokens in a sequence, enabling the model to capture long-range dependencies.",
    },
  },
  {
    id: "concept-2",
    label: "Code Embeddings",
    type: "Concept",
    metadata: {
      summary:
        "Dense vector representations of source code tokens that capture semantic meaning, enabling similarity search and retrieval-augmented generation.",
    },
  },
];

const edges = [
  // CONTAINS (file → class/function)
  { source: "file-1", target: "func-1", label: "CONTAINS" },
  { source: "file-2", target: "class-1", label: "CONTAINS" },
  { source: "file-2", target: "class-3", label: "CONTAINS" },
  { source: "file-3", target: "class-2", label: "CONTAINS" },
  { source: "file-4", target: "func-2", label: "CONTAINS" },
  { source: "file-5", target: "func-3", label: "CONTAINS" },

  // IMPORTS
  { source: "file-1", target: "file-2", label: "IMPORTS" },
  { source: "file-1", target: "file-3", label: "IMPORTS" },
  { source: "file-4", target: "file-2", label: "IMPORTS" },

  // CALLS
  { source: "func-1", target: "func-3", label: "CALLS" },
  { source: "func-1", target: "func-2", label: "CALLS" },

  // EXTENDS
  { source: "class-3", target: "class-1", label: "EXTENDS" },

  // EXTRACTED_FROM (concept ← class)
  { source: "class-1", target: "concept-1", label: "EXTRACTED_FROM" },
  { source: "class-2", target: "concept-2", label: "EXTRACTED_FROM" },

  // RELATES_TO
  { source: "concept-1", target: "concept-2", label: "RELATES_TO" },
  { source: "file-1", target: "file-4", label: "IMPORTS" },
];

module.exports = { nodes, edges };
