"""Create core tables for MyGearing backend."""

from __future__ import annotations

import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects.postgresql import UUID

# revision identifiers, used by Alembic.
revision = "0001_create_core_tables"
down_revision = None
branch_labels = None
depends_on = None

account_type_enum = sa.Enum(
    "INDIVIDUAL",
    "COMPANY",
    "TRUST",
    "SMSF",
    name="accounttype",
)

membership_type_enum = sa.Enum(
    "INVESTOR",
    "AGENCY",
    "BUSINESS",
    name="membershiptype",
)

user_role_enum = sa.Enum(
    "ADMINISTRATORS",
    "MANAGERS",
    "AGENTS",
    "CUSTOMERS",
    name="userrole",
)


def upgrade() -> None:
    bind = op.get_bind()
    account_type_enum.create(bind, checkfirst=True)
    membership_type_enum.create(bind, checkfirst=True)
    user_role_enum.create(bind, checkfirst=True)

    op.create_table(
        "memberships",
        sa.Column("membership_id", UUID(as_uuid=True), primary_key=True),
        sa.Column("name", membership_type_enum, nullable=False),
        sa.Column("price_aud", sa.Numeric(10, 2), nullable=False),
        sa.Column("credits", sa.Integer(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.text("CURRENT_TIMESTAMP"), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.text("CURRENT_TIMESTAMP"), nullable=False),
    )

    op.create_table(
        "accounts",
        sa.Column("account_id", UUID(as_uuid=True), primary_key=True),
        sa.Column("abn", sa.String(length=11), nullable=True),
        sa.Column("name", sa.String(length=255), nullable=False),
        sa.Column("email", sa.String(length=255), nullable=False),
        sa.Column("phone", sa.String(length=50), nullable=True),
        sa.Column("mobile", sa.String(length=50), nullable=True),
        sa.Column("account_type", account_type_enum, nullable=True),
        sa.Column("remaining_credits", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("membership_id", UUID(as_uuid=True), sa.ForeignKey("memberships.membership_id", ondelete="SET NULL"), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.text("CURRENT_TIMESTAMP"), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.text("CURRENT_TIMESTAMP"), nullable=False),
    )
    op.create_index("idx_accounts_membership", "accounts", ["membership_id"])

    op.create_table(
        "agencies",
        sa.Column("agency_id", UUID(as_uuid=True), primary_key=True),
        sa.Column("account_id", UUID(as_uuid=True), sa.ForeignKey("accounts.account_id", ondelete="CASCADE"), nullable=False),
        sa.Column("name", sa.String(length=255), nullable=False),
        sa.Column("account_type", account_type_enum, nullable=True),
        sa.Column("email", sa.String(length=255), nullable=False),
        sa.Column("abn", sa.String(length=11), nullable=False),
        sa.Column("phone", sa.String(length=50), nullable=False),
        sa.Column("logo", sa.Text(), nullable=True),
        sa.Column("address", sa.Text(), nullable=True),
        sa.Column("is_branch", sa.Boolean(), nullable=False, server_default=sa.text("FALSE")),
        sa.Column("parent_agency_id", UUID(as_uuid=True), sa.ForeignKey("agencies.agency_id", ondelete="SET NULL"), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.text("CURRENT_TIMESTAMP"), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.text("CURRENT_TIMESTAMP"), nullable=False),
    )
    op.create_index("idx_agencies_account", "agencies", ["account_id"])
    op.create_index("idx_agencies_parent", "agencies", ["parent_agency_id"])

    op.create_table(
        "users",
        sa.Column("user_id", UUID(as_uuid=True), primary_key=True),
        sa.Column("name", sa.String(length=255), nullable=False),
        sa.Column("last_name", sa.String(length=255), nullable=False),
        sa.Column("email", sa.String(length=255), nullable=False, unique=True),
        sa.Column("mobile", sa.String(length=50), nullable=True),
        sa.Column("profile_picture", sa.Text(), nullable=True),
        sa.Column("role", user_role_enum, nullable=False, server_default="AGENTS"),
        sa.Column("account_id", UUID(as_uuid=True), sa.ForeignKey("accounts.account_id", ondelete="SET NULL"), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.text("CURRENT_TIMESTAMP"), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.text("CURRENT_TIMESTAMP"), nullable=False),
    )
    op.create_index("idx_users_account", "users", ["account_id"])
    op.create_index("idx_users_email", "users", ["email"])
    op.create_index("idx_users_role", "users", ["role"])

    op.create_table(
        "agents",
        sa.Column("agent_id", UUID(as_uuid=True), primary_key=True),
        sa.Column("full_name", sa.String(length=255), nullable=False),
        sa.Column("phone", sa.String(length=50), nullable=True),
        sa.Column("mobile", sa.String(length=50), nullable=True),
        sa.Column("email", sa.String(length=255), nullable=False),
        sa.Column("photo", sa.Text(), nullable=True),
        sa.Column("agency_id", UUID(as_uuid=True), sa.ForeignKey("agencies.agency_id", ondelete="SET NULL"), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.text("CURRENT_TIMESTAMP"), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.text("CURRENT_TIMESTAMP"), nullable=False),
    )
    op.create_index("idx_agents_agency", "agents", ["agency_id"])
    op.create_index("idx_agents_email", "agents", ["email"])

    op.create_table(
        "todos",
        sa.Column("todo_id", UUID(as_uuid=True), primary_key=True),
        sa.Column("name", sa.String(length=255), nullable=True),
        sa.Column("content", sa.Text(), nullable=True),
        sa.Column("account", sa.String(length=255), nullable=True),
        sa.Column("user_id", UUID(as_uuid=True), sa.ForeignKey("users.user_id", ondelete="CASCADE"), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.text("CURRENT_TIMESTAMP"), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.text("CURRENT_TIMESTAMP"), nullable=False),
    )
    op.create_index("idx_todos_user", "todos", ["user_id"])


def downgrade() -> None:
    op.drop_index("idx_todos_user", table_name="todos")
    op.drop_table("todos")

    op.drop_index("idx_agents_email", table_name="agents")
    op.drop_index("idx_agents_agency", table_name="agents")
    op.drop_table("agents")

    op.drop_index("idx_users_role", table_name="users")
    op.drop_index("idx_users_email", table_name="users")
    op.drop_index("idx_users_account", table_name="users")
    op.drop_table("users")

    op.drop_index("idx_agencies_parent", table_name="agencies")
    op.drop_index("idx_agencies_account", table_name="agencies")
    op.drop_table("agencies")

    op.drop_index("idx_accounts_membership", table_name="accounts")
    op.drop_table("accounts")

    op.drop_table("memberships")

    user_role_enum.drop(op.get_bind(), checkfirst=True)
    membership_type_enum.drop(op.get_bind(), checkfirst=True)
    account_type_enum.drop(op.get_bind(), checkfirst=True)

