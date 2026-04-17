"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import styled from "styled-components";

const PageWrapper = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #fafafa;
  padding: 16px;
  min-height: 100vh;
`;

const Card = styled.div`
  width: 100%;
  max-width: 420px;
  border-radius: 16px;
  border: 1px solid #e4e4e7;
  background-color: #ffffff;
  padding: 32px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
`;

const Title = styled.h1`
  margin-bottom: 24px;
  text-align: center;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: #18181b;
`;

const ErrorMessage = styled.div`
  margin-bottom: 16px;
  border-radius: 8px;
  background-color: #fef2f2;
  padding: 12px;
  font-size: 14px;
  color: #b91c1c;
`;

const ProfileSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
`;

const ProfileImage = styled(Image)`
  border-radius: 50%;
`;

const ProfileInfo = styled.div`
  text-align: center;
`;

const ProfileName = styled.p`
  font-size: 18px;
  font-weight: 500;
  color: #18181b;
`;

const ProfileEmail = styled.p`
  font-size: 14px;
  color: #71717a;
`;

const SignOutLink = styled(Link)`
  display: inline-block;
  margin-top: 8px;
  border-radius: 9999px;
  border: 1px solid #e4e4e7;
  padding: 8px 20px;
  font-size: 14px;
  font-weight: 500;
  color: #3f3f46;
  text-decoration: none;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f4f4f5;
  }
`;

const GoogleButton = styled.a`
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border-radius: 9999px;
  background-color: #18181b;
  padding: 12px 20px;
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  text-decoration: none;
  transition: background-color 0.2s;

  &:hover {
    background-color: #3f3f46;
  }
`;

const LoadingWrapper = styled.div`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  color: #71717a;
`;

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function HomeContent() {
  const searchParams = useSearchParams();

  const name = searchParams.get("name");
  const email = searchParams.get("email");
  const picture = searchParams.get("picture");
  const error = searchParams.get("error");

  const isLoggedIn = name && email;

  return (
    <PageWrapper>
      <Card>
        <Title>OAuth Demo</Title>

        {error && (
          <ErrorMessage>
            {error === "access_denied"
              ? "Access was denied. Please try again."
              : `Authentication error: ${error}`}
          </ErrorMessage>
        )}

        {isLoggedIn ? (
          <ProfileSection>
            {picture && (
              <ProfileImage
                src={picture}
                alt={`${name}'s profile`}
                width={80}
                height={80}
                referrerPolicy="no-referrer"
                unoptimized
              />
            )}
            <ProfileInfo>
              <ProfileName>{name}</ProfileName>
              <ProfileEmail>{email}</ProfileEmail>
            </ProfileInfo>
            <SignOutLink href="/">Sign Out</SignOutLink>
          </ProfileSection>
        ) : (
          <GoogleButton href="/api/auth/login">
            <GoogleIcon />
            Sign in with Google
          </GoogleButton>
        )}
      </Card>
    </PageWrapper>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <LoadingWrapper>
          <p>Loading...</p>
        </LoadingWrapper>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
