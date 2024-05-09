"use client";

import { useEffect, useState } from "react";
import {
  Button,
  Input,
  NextUIProvider,
  Spinner,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  ModalContent,
  Link,
  NavbarBrand,
  NavbarContent,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
  Navbar as NextUINavbar,
} from "@nextui-org/react";
import type { User } from "@prisma/client";
import { SessionProvider, signOut, useSession } from "next-auth/react";
import { Status } from "@/types/status";
import CopyIcon from "@/components/icons/CopyIcon";
import { hasAdminPermissions } from "@/lib/utils/permissions";
import { trpc } from "@/lib/trpc/client";
import Provider from "@/lib/trpc/Provider";
import { Permission } from "@/types/permission";
import PipelineLogoLong from "@/components/icons/PipelineLogoLong";
import { PipelineButton } from "@/components/ui/PipelineButton";

export default function Page() {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  return (
    <Provider>
      <SessionProvider>
        <NextUIProvider>
          <NextUINavbar
            onMenuOpenChange={setIsMenuOpen}
            position="sticky"
            maxWidth="full"
            isBlurred={false}
          >
            <NavbarContent
              justify="start"
              className="flex flex-row justify-between"
            >
              <NavbarBrand>
                <PipelineLogoLong className="-mx-7 h-12" />
              </NavbarBrand>

              <NavbarMenuToggle
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              />
            </NavbarContent>

            <NavbarMenu>
              <NavbarMenuItem>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </NavbarMenuItem>
              <NavbarMenuItem>
                <Link href="/dashboard" className="hover:underline">
                  Manage Announcements
                </Link>
              </NavbarMenuItem>
              <NavbarMenuItem>
                <Link href="/dashboard/admin/users" className="hover:underline">
                  Manage Users
                </Link>
              </NavbarMenuItem>
              <NavbarMenuItem>
                <PipelineButton
                  onClick={async () => await signOut()}
                  size="md"
                  color="default"
                >
                  Sign out
                </PipelineButton>
              </NavbarMenuItem>
            </NavbarMenu>
          </NextUINavbar>

          <Components />
        </NextUIProvider>
      </SessionProvider>
    </Provider>
  );
}

function Components() {
  const [users, setUsers] = useState<User[]>([]);
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<String>("");
  const [copiedPassword, setCopiedPassword] = useState<boolean>(false);
  const [newUserPassword, setNewUserPassword] = useState<string>("");

  const [makeAdminStatus, setMakeAdminStatus] = useState<Status>("idle");
  const [deleteUserStatus, setDeleteUserStatus] = useState<Status>("idle");
  const [addUserStatus, setAddUserStatus] = useState<Status>("idle");
  const [getUsersStatus, setGetUsersStatus] = useState<Status>("idle");

  const [user, setUser] = useState<User | null>(null);
  const [query, setQuery] = useState<string>("");

  const { data: session, status } = useSession();

  const { mutateAsync: createUser } = trpc.createUser.useMutation();
  const { mutateAsync: getManyUsers } = trpc.getManyUsers.useMutation();
  const { mutateAsync: deleteUser } = trpc.deleteUser.useMutation();
  const { mutateAsync: updatePermissions } =
    trpc.updatePermissions.useMutation();

  const {
    isOpen: isMakeAdminModalOpen,
    onOpen: onMakeAdminModalOpen,
    onClose: onMakeAdminModalClose,
  } = useDisclosure();

  const {
    isOpen: isDeleteUserModalOpen,
    onOpen: onDeleteUserModalOpen,
    onClose: onDeleteUserModalClose,
  } = useDisclosure();

  const {
    isOpen: isRemoveAdminModalOpen,
    onOpen: onRemoveAdminModalOpen,
    onClose: onRemoveAdminModalClose,
  } = useDisclosure();

  const {
    isOpen: isAddUserModalOpen,
    onOpen: onAddUserModalOpen,
    onClose: onAddUserModalClose,
  } = useDisclosure();

  useEffect(() => {
    if (getUsersStatus !== "idle" || status !== "authenticated" || !session) {
      return;
    }

    setGetUsersStatus("loading");

    getManyUsers({ auth: session.user.secret })
      .then((res) => {
        // convert the updatedAt and createdAt to a date object
        setUsers(
          res.users.map((user) => ({
            ...user,
            createdAt: new Date(user.createdAt),
            updatedAt: new Date(user.updatedAt),
          })),
        );

        setGetUsersStatus("success");
      })
      .catch(() => {
        setGetUsersStatus("error");
      });
  }, [getUsersStatus, session, status]);

  if (status === "loading") {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-6 lg:p-12">
        <Spinner color="primary" size="md" />
      </main>
    );
  }

  if (status === "unauthenticated" || !session) {
    return (
      <main className="flex min-h-screen w-screen flex-col items-center justify-center p-12">
        <div className="flex w-full max-w-xl flex-col items-center justify-center gap-6">
          <div className="flex flex-col items-center gap-1">
            <h1 className="text-center text-4xl font-bold">
              Invalid permissions
            </h1>
            <p className="text-center text-lg">
              You do not have the required permissions to access this page.
            </p>
          </div>

          <PipelineButton
            color="primary"
            as={Link}
            href="/auth/signin"
            className="w-full"
          >
            Sign in
          </PipelineButton>
        </div>
      </main>
    );
  }

  /**
   * Store whether the user is an admin.
   */
  const isAdmin = hasAdminPermissions(session.user.permissions);

  if (!isAdmin) {
    return (
      <main className="flex min-h-screen w-screen flex-col items-center justify-center p-12">
        <div className="flex w-full max-w-xl flex-col items-center justify-center gap-6">
          <div className="flex flex-col items-center gap-1">
            <h1 className="text-center text-4xl font-bold">
              Invalid permissions
            </h1>
            <p className="text-center text-lg">
              You do not have the required permissions to access this page.
            </p>
          </div>

          <PipelineButton
            color="primary"
            as={Link}
            href="/auth/signin"
            className="w-full"
          >
            Sign in
          </PipelineButton>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen w-full flex-col items-start justify-start gap-4 p-12">
      {/**
       * User info
       */}
      <section className="flex w-full flex-col items-start justify-start gap-6 rounded-xl border p-6">
        <div className="flex w-full flex-col items-start justify-start gap-1">
          <h1 className="text-4xl font-bold">
            Welcome, {session.user.email.split("@")[0]}!
          </h1>
          {/** Email */}
          <p className="w-full max-w-lg text-base">
            You are currently signed in as {session.user.email}.
          </p>

          {/** Permissions list */}
          <div className="flex flex-row items-center justify-start gap-2">
            {session.user.permissions.length > 0 ? (
              session.user.permissions.map((permission) => (
                <p
                  key={permission}
                  className="rounded-xl border px-2 py-1 text-xs text-brand-neutral-700"
                >
                  {permission.toUpperCase()}
                </p>
              ))
            ) : (
              <p className="rounded-xl border px-2 py-1 text-xs text-brand-neutral-700">
                USER
              </p>
            )}
          </div>

          <div className="mt-4 flex w-full flex-row items-center justify-start gap-2">
            <PipelineButton
              onClick={async () => await signOut()}
              color="default"
            >
              Sign out
            </PipelineButton>

            <PipelineButton as={Link} href="/dashboard" color="primary">
              Manage Announcements
            </PipelineButton>
          </div>
        </div>
      </section>

      {/**
       * Manage announcements
       */}
      <section className="flex w-full flex-col items-start justify-start gap-6 rounded-xl border p-6">
        <div className="flex w-full flex-col items-start justify-start gap-2">
          <h1 className="text-4xl font-bold sm:text-5xl">Manage Users</h1>
          <p className="text-sm text-brand-neutral-400">
            Manage and create users in the system.
          </p>
        </div>

        <div className="flex w-full flex-col items-start justify-center gap-7">
          <div className="flex w-full flex-col items-start justify-start gap-4">
            <div className="flex w-full flex-col items-start justify-start gap-1">
              <h2 className="text-xl font-bold">Create a new user</h2>
              <p className="w-full max-w-xl text-sm text-brand-neutral-400">
                Enter the email of the user you would like to create. A
                temporary password will be generated which they can use to login
                and change their password.
              </p>
            </div>

            <Input
              label="Email"
              placeholder="Enter the email of the user to create"
              type="email"
              // create a config for this (zod + react-hook-form)
              minLength={8}
              maxLength={255}
              className="w-full"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />

            <PipelineButton
              size="md"
              className="w-full disabled:opacity-50"
              color="primary"
              disabled={addUserStatus === "loading"}
              onClick={async () => {
                if (email.length < 8) {
                  setError("Email must be at least 8 characters.");
                  setAddUserStatus("error");

                  return;
                }

                if (email.length > 255) {
                  setError("Email must be at most 255 characters.");
                  setAddUserStatus("error");

                  return;
                }

                setAddUserStatus("loading");

                if (users.find((user) => user.email === email)) {
                  setError("User already exists.");
                  setAddUserStatus("error");

                  return;
                }

                await createUser({
                  auth: session.user.secret,
                  email,
                })
                  .then((res) => {
                    setNewUserPassword(res.user.tempPassword);

                    setUsers([
                      ...users,
                      {
                        ...res.user.data,
                        createdAt: new Date(res.user.data.createdAt),
                        updatedAt: new Date(res.user.data.updatedAt),
                      },
                    ]);

                    setAddUserStatus("success");
                    setError("");

                    onAddUserModalOpen();
                  })
                  .catch((error) => {
                    setError(error.message);
                    setAddUserStatus("error");
                  });
              }}
            >
              {addUserStatus === "loading" ? (
                <Spinner color="white" size="sm" />
              ) : (
                "Create user"
              )}
            </PipelineButton>

            {error && (
              <p className="text-sm text-red-500">An error occurred: {error}</p>
            )}
          </div>

          <div className="flex w-full flex-col items-start justify-start gap-1">
            <h2 className="text-xl font-bold">Users</h2>
            <p className="text-sm text-brand-neutral-400">
              View and manage all users in the system.
            </p>
            <Input
              label="Search"
              placeholder="Search for an user"
              className="mt-2 w-full"
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="flex w-full flex-wrap items-start justify-start gap-4">
            {users
              .filter((user) =>
                user.email.toLowerCase().includes(query.toLowerCase()),
              )
              .map((user) => (
                <div
                  key={user.id}
                  className="relative flex h-full max-h-72 w-full min-w-fit flex-col items-start justify-start gap-3 rounded-xl bg-brand-neutral-50 p-4 lg:max-w-72"
                >
                  <div className="flex flex-row items-center justify-start gap-2">
                    {user.permissions.length > 0 ? (
                      user.permissions.map((permission) => (
                        <p
                          key={permission}
                          className="rounded-xl border px-2 py-1 text-xs text-brand-neutral-700"
                        >
                          {permission.toUpperCase()}
                        </p>
                      ))
                    ) : (
                      <p className="rounded-xl border px-2 py-1 text-xs text-brand-neutral-700">
                        USER
                      </p>
                    )}
                  </div>

                  <div className="flex w-full flex-col items-start justify-start gap-1">
                    <h1 className="text-2xl font-bold">
                      {user.email.split("@")[0]}
                    </h1>
                    <p className="text-sm text-brand-neutral-400">
                      {user.email}
                    </p>
                  </div>

                  <p className="w-full truncate text-xs text-brand-neutral-400 lg:max-w-72">
                    This user was created{" "}
                    {new Date(user.createdAt).toLocaleDateString()} by
                    <br />
                    <strong>{user.createdBy ?? "unknown"}</strong>
                  </p>

                  <div className="mt-4 flex flex-row items-center justify-start gap-2">
                    <PipelineButton
                      size="sm"
                      className="w-32 disabled:opacity-50"
                      color="default"
                      disabled={
                        user.id === session.user.id ||
                        user.permissions.includes(Permission.SUPERADMIN)
                      }
                      onClick={() => {
                        setUser(user);

                        if (user.permissions.includes("admin")) {
                          return onRemoveAdminModalOpen();
                        }

                        onMakeAdminModalOpen();
                      }}
                    >
                      {hasAdminPermissions(user.permissions as Permission[])
                        ? "Remove admin"
                        : "Make admin"}
                    </PipelineButton>

                    <PipelineButton
                      size="sm"
                      className="w-40 disabled:opacity-50"
                      disabled={
                        user.id === session.user.id ||
                        user.permissions.includes(Permission.SUPERADMIN)
                      }
                      color="danger"
                      onClick={() => {
                        setUser(user);

                        onDeleteUserModalOpen();
                      }}
                    >
                      Delete user
                    </PipelineButton>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <Modal
          size="lg"
          isDismissable={false}
          isOpen={isAddUserModalOpen}
          onClose={onAddUserModalClose}
        >
          <ModalContent>
            {(onClose) => (
              <>
                <ModalHeader>User created</ModalHeader>
                <ModalBody>
                  <p>
                    The user has been created successfully. Below is a temporary
                    password which they can use to login.{" "}
                    <strong>Please copy it and send it to them.</strong>
                    <br />
                    <br />
                    Once you close this modal, you will not be able to see this
                    password again.
                  </p>

                  <p className="mt-4 text-sm text-brand-neutral-400">
                    Password for {email}:
                  </p>
                  <div className="flex flex-row items-center justify-between gap-2 rounded-xl border p-2">
                    <p className="truncate text-sm">{newUserPassword}</p>
                    <div className="flex flex-row items-center justify-center gap-2">
                      <CopyIcon
                        className="hover:bg-brand-neutral-100 cursor-pointer rounded-xl p-1 duration-300 ease-in-out"
                        onClick={() => {
                          navigator.clipboard.writeText(newUserPassword);

                          setCopiedPassword(true);

                          setTimeout(() => {
                            setCopiedPassword(false);
                          }, 2000);
                        }}
                      />

                      {copiedPassword && <p className="text-sm">Copied!</p>}
                    </div>
                  </div>
                </ModalBody>
                <ModalFooter>
                  <PipelineButton
                    color="warning"
                    className="text-white"
                    onPress={() => {
                      setNewUserPassword("");
                      setEmail("");

                      onClose();
                    }}
                  >
                    Close
                  </PipelineButton>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>

        {user && (
          <>
            <Modal
              size="lg"
              isOpen={isMakeAdminModalOpen}
              onClose={onMakeAdminModalClose}
            >
              <ModalContent>
                {(onClose) => (
                  <>
                    <ModalHeader>Make user an admin</ModalHeader>
                    <ModalBody>
                      <p>
                        Are you sure you want to make this user an admin? They
                        will have access to all admin features.
                      </p>
                    </ModalBody>
                    <ModalFooter>
                      <PipelineButton color="default" onPress={onClose}>
                        Cancel
                      </PipelineButton>
                      <PipelineButton
                        color="primary"
                        className="disabled:opacity-50"
                        disabled={makeAdminStatus === "loading"}
                        onClick={async () => {
                          setMakeAdminStatus("loading");

                          await updatePermissions({
                            auth: session.user.secret,
                            userId: user.id,
                            permissions: ["admin"],
                          })
                            .then((res) => {
                              const newUsers = users.map((user) =>
                                user.id === res.user.id
                                  ? {
                                      ...res.user,
                                      createdAt: new Date(res.user.createdAt),
                                      updatedAt: new Date(res.user.updatedAt),
                                    }
                                  : user,
                              );

                              setUsers(newUsers);
                              setMakeAdminStatus("success");

                              onMakeAdminModalClose();
                            })
                            .catch(() => {
                              setMakeAdminStatus("error");
                            });
                        }}
                      >
                        {makeAdminStatus === "loading" ? (
                          <Spinner color="white" size="sm" />
                        ) : (
                          "Make admin"
                        )}
                      </PipelineButton>
                    </ModalFooter>
                  </>
                )}
              </ModalContent>
            </Modal>

            <Modal
              size="lg"
              isOpen={isDeleteUserModalOpen}
              onClose={onDeleteUserModalClose}
            >
              <ModalContent>
                {(onClose) => (
                  <>
                    <ModalHeader>Delete user</ModalHeader>
                    <ModalBody>
                      <p>
                        Are you sure you want to delete this user? This action
                        cannot be undone.
                      </p>
                    </ModalBody>
                    <ModalFooter>
                      <PipelineButton color="default" onPress={onClose}>
                        Cancel
                      </PipelineButton>
                      <PipelineButton
                        color="danger"
                        disabled={deleteUserStatus === "loading"}
                        className="disabled:opacity-50"
                        onClick={async () => {
                          setDeleteUserStatus("loading");

                          await deleteUser({
                            auth: session.user.secret,
                            userId: user.id,
                          })
                            .then((res) => {
                              const newUsers = users.filter(
                                (user) => user.id !== res.user.id,
                              );

                              setUsers(newUsers);
                              setDeleteUserStatus("success");

                              onDeleteUserModalClose();
                            })
                            .catch(() => {
                              setDeleteUserStatus("error");
                            });
                        }}
                      >
                        {deleteUserStatus === "loading" ? (
                          <Spinner color="white" size="sm" />
                        ) : (
                          "Delete"
                        )}
                      </PipelineButton>
                    </ModalFooter>
                  </>
                )}
              </ModalContent>
            </Modal>

            <Modal
              size="lg"
              isOpen={isRemoveAdminModalOpen}
              onClose={onRemoveAdminModalClose}
            >
              <ModalContent>
                {(onClose) => (
                  <>
                    <ModalHeader>Remove admin</ModalHeader>
                    <ModalBody>
                      <p>
                        Are you sure you want to remove this user&apos;s admin
                        privileges? They will no longer have access to admin
                        features.
                      </p>
                    </ModalBody>
                    <ModalFooter>
                      <PipelineButton color="default" onPress={onClose}>
                        Cancel
                      </PipelineButton>
                      <PipelineButton
                        color="danger"
                        disabled={makeAdminStatus === "loading"}
                        className="disabled:opacity-50"
                        onClick={async () => {
                          setMakeAdminStatus("loading");

                          await updatePermissions({
                            auth: session.user.secret,
                            userId: user.id,
                            permissions: [],
                          })
                            .then((res) => {
                              const newUsers = users.map((user) =>
                                user.id === res.user.id
                                  ? {
                                      ...res.user,
                                      createdAt: new Date(res.user.createdAt),
                                      updatedAt: new Date(res.user.updatedAt),
                                    }
                                  : user,
                              );

                              setUsers(newUsers);
                              setMakeAdminStatus("success");

                              onRemoveAdminModalClose();
                            })
                            .catch(() => {
                              setMakeAdminStatus("error");
                            });
                        }}
                      >
                        {makeAdminStatus === "loading" ? (
                          <Spinner color="white" size="sm" />
                        ) : (
                          "Remove admin"
                        )}
                      </PipelineButton>
                    </ModalFooter>
                  </>
                )}
              </ModalContent>
            </Modal>
          </>
        )}
      </section>
    </main>
  );
}
