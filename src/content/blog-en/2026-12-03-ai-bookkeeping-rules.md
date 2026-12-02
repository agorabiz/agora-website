---
title: "To Semi-Automate Bookkeeping with AI, Start with Bookkeeping Rules"
date: 2026-12-03
summary: "What we learned by connecting accounting software to AI: how to build the bookkeeping rules that form the foundation of AI-assisted accounting, and why uncertain items are set aside for review."
draft: false
---

We want to bring AI into our back-office work, not only into systems development. Our goals are to automate bookkeeping, speed up financial analysis, and automate goal management. This article describes the first step we took.

## Introduction: Connecting Tools Alone Does Not Run Bookkeeping

Bookkeeping work breaks down into three parts: recording transactions, checking them, and analyzing the results. AI-driven automation of transaction recording is spreading, but when we tried it ourselves, simply connecting accounting software to an AI did not work as expected. The key was the "bookkeeping rules."

## Connecting Accounting Software and AI

We connected Claude to our freee company data and started by reading unprocessed transactions. Setup required no terminal; everything was done through on-screen operations.

![The freee plugin description screen](/images/blog/2026-12-03/freee-plugin.png)

## Past Entries Hold the Answers to Judgment Calls

When we matched 500 recent journal entries against processed transactions, we found that the same description usually carried the same account. Travel expenses, publications and books, and payment fees occurred often and were judged consistently.

However, some descriptions were recorded under different accounts. For example, one bank transfer recipient appeared under officer compensation, travel expenses, and communication expenses. AI should not decide such cases. Collecting past results made it clear which items can be automated and which ones people must decide.

## Do Not Automate Everything: Set Uncertain Items Aside

We do not need to automate everything. We decided to set the following items aside and have a tax accountant review them:

- Items where past entries were judged inconsistently
- Items not yet processed
- Transfers to personal accounts (whether they are advances or owner withdrawals)

With this approach, AI's role is limited to proposing high-confidence candidates and separating out the items it is unsure about. People only need to review the separated candidates and register them.

![A screen showing bookkeeping candidates generated from past results](/images/blog/2026-12-03/ai-candidates.png)

## Bookkeeping Rules Are the Foundation of AI Accounting

Writing the judgment criteria down produced three benefits:

- Anyone reviewing them reaches the same judgment, and the work can be handed over when staff change
- It is clear where AI should stop
- Items to confirm with the tax accountant are organized, so exchanges become faster

In short, bookkeeping rules are a blueprint showing what AI should handle and what people should decide. Using AI without such rules makes its reasoning invisible and leads to more corrections later.

## Summary: Semi-Automated Accounting Starts with Writing the Rules

To achieve semi-automated accounting with AI, the shortest route is first to turn past judgments into written bookkeeping rules. Adopting tools comes after that. Going forward, we plan to extend this to rule-based recording, monthly financial analysis, and numerical goal management.
