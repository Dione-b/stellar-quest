# Contributing to Stellar Quest - JavaScript Implementation

Thank you for your interest in contributing to this JavaScript implementation of Stellar Quest challenges! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Issues

Before creating an issue, please:
1. Check if the issue already exists
2. Use the issue templates when available
3. Provide clear steps to reproduce the problem
4. Include relevant system information

### Suggesting Features

We welcome feature suggestions! Please:
1. Check existing issues and discussions first
2. Provide a clear description of the proposed feature
3. Explain the use case and benefits
4. Consider implementation complexity

### Code Contributions

#### Getting Started

1. **Fork the repository**
2. **Clone your fork**:
   ```bash
   git clone https://github.com/yourusername/stellar-quest.git
   cd stellar-quest
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

#### Development Guidelines

##### Code Style
- Use meaningful variable and function names
- Add comments for complex operations
- Follow JavaScript best practices
- Include proper error handling
- Use async/await for asynchronous operations

##### Example Structure
When adding new examples, follow this structure:

```javascript
const {
  Keypair,
  Horizon,
  TransactionBuilder,
  Networks,
  Operation,
  BASE_FEE,
} = require("stellar-sdk");

async function main() {
  try {
    // Your code here
    console.log("✅ Operation successful!");
  } catch (error) {
    console.error("❌ An error occurred!");
    if (error.response && error.response.data) {
      const errorData = error.response.data.extras
        ? error.response.data.extras
        : error.response.data;
      console.log(`More details:\n${JSON.stringify(errorData, null, 2)}`);
    } else {
      console.log(error);
    }
  }
}

main();
```

##### File Naming
- Use descriptive names: `1_create_account.js`, `2_payments.js`
- Follow the existing numbering system
- Use lowercase with underscores

##### Documentation
- Add clear comments explaining what each example does
- Include expected outcomes
- Mention any prerequisites or setup requirements

#### Testing Your Changes

1. **Test your examples**:
   ```bash
   node src/level-01/your-new-example.js
   ```

2. **Verify on Stellar Testnet**:
   - Check transactions on [Stellar Expert](https://stellar.expert/explorer/testnet)
   - Ensure accounts are properly funded
   - Verify operation results

#### Submitting Changes

1. **Commit your changes**:
   ```bash
   git add .
   git commit -m "Add: Brief description of your changes"
   ```

2. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create a Pull Request**:
   - Use the PR template
   - Provide a clear description
   - Link any related issues
   - Include screenshots if applicable

### Pull Request Guidelines

#### Before Submitting
- [ ] Code follows the project's style guidelines
- [ ] Examples work correctly on Stellar Testnet
- [ ] Documentation is updated if needed
- [ ] No sensitive keys are committed
- [ ] Changes are tested thoroughly

#### PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Code refactoring

## Testing
- [ ] Tested on Stellar Testnet
- [ ] All examples run successfully
- [ ] No breaking changes

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No sensitive data committed
```

## 📚 Learning Resources

### Stellar Documentation
- [Stellar Developers](https://developers.stellar.org/)
- [Stellar SDK Reference](https://stellar.github.io/js-stellar-sdk/)
- [Stellar Laboratory](https://laboratory.stellar.org/)

### Community
- [Stellar Discord](https://discord.gg/stellar)
- [Stellar Reddit](https://reddit.com/r/stellar)
- [Stellar Stack Exchange](https://stellar.stackexchange.com/)

## 🏷️ Issue Labels

We use labels to categorize issues:
- `bug`: Something isn't working
- `enhancement`: New feature or request
- `documentation`: Improvements to documentation
- `good first issue`: Good for newcomers
- `help wanted`: Extra attention is needed
- `question`: Further information is requested

## 📞 Getting Help

If you need help:
1. Check existing issues and discussions
2. Join our Discord community
3. Create a new issue with the "question" label

## 🎯 Project Goals

Our main goals are:
- Provide clear, educational JavaScript implementations of Stellar Quest challenges
- Help developers learn blockchain concepts through hands-on coding
- Build a supportive community around Stellar development
- Maintain high code quality and educational value
- Bridge the gap between Stellar Quest challenges and practical JavaScript implementations

## 📄 License

By contributing, you agree that your contributions will be licensed under the ISC License.

---

Thank you for contributing to Stellar Quest! 🚀
